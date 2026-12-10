#!/usr/bin/env python3
"""Validate Arabic-first project timing, WAV narration, and subtitle cues."""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path
from typing import Any

ARABIC_MARK_RANGES = (
    (0x0610, 0x061A),
    (0x064B, 0x065F),
    (0x0670, 0x0670),
    (0x06D6, 0x06ED),
    (0x08D3, 0x08FF),
)


def is_arabic_diacritic(char: str) -> bool:
    codepoint = ord(char)
    return any(start <= codepoint <= end for start, end in ARABIC_MARK_RANGES)


def probe_audio(audio_path: Path, ffprobe: str = "ffprobe") -> dict[str, Any]:
    command = [
        ffprobe, "-v", "error", "-show_entries",
        "stream=codec_type,codec_name,sample_rate,channels",
        "-show_entries", "format=duration", "-of", "json", str(audio_path),
    ]
    result = subprocess.run(command, capture_output=True, text=True, check=False)
    if result.returncode != 0:
        raise RuntimeError(result.stderr.strip() or "ffprobe failed")
    return json.loads(result.stdout)


def validate_project_data(
    data: dict[str, Any],
    project_dir: Path,
    audio_metadata: dict[str, Any] | None,
) -> list[str]:
    errors: list[str] = []
    project_id = data.get("id", "<unknown>")
    duration_ms = data.get("durationMs")
    fps = data.get("fps")

    if data.get("schemaVersion") != "1.0":
        errors.append("schemaVersion must be '1.0'")
    if not isinstance(project_id, str) or not project_id.strip():
        errors.append("id must be a non-empty string")
    if not isinstance(duration_ms, int) or duration_ms <= 0:
        errors.append("durationMs must be a positive integer")
    if not isinstance(fps, int) or fps not in (24, 25, 30, 50, 60):
        errors.append("fps must be one of 24, 25, 30, 50, or 60")
    if data.get("direction") != "rtl":
        errors.append("direction must be 'rtl' for Arabic-first projects")

    narration = data.get("narration")
    if not isinstance(narration, dict):
        errors.append("narration object is required")
        narration = {}
    narration_text = narration.get("text")
    if not isinstance(narration_text, str) or not narration_text.strip():
        errors.append("narration.text must contain the full narration text")

    audio = data.get("audio")
    if not isinstance(audio, dict):
        errors.append("audio object is required")
        audio = {}
    audio_file = audio.get("file")
    if not isinstance(audio_file, str) or not audio_file.lower().endswith(".wav"):
        errors.append("audio.file must point to the canonical local WAV narration file")
        audio_path = None
    else:
        audio_path = (project_dir / audio_file).resolve()
        if not audio_path.is_relative_to(project_dir.resolve()):
            errors.append("audio.file must stay inside the project directory")
            audio_path = None
        elif not audio_path.is_file():
            errors.append(f"narration WAV file does not exist: {audio_file}")

    if audio_metadata is not None:
        streams = audio_metadata.get("streams", [])
        audio_streams = [stream for stream in streams if stream.get("codec_type") == "audio"]
        if len(audio_streams) != 1:
            errors.append("WAV narration must contain exactly one audio stream")
        elif audio_streams:
            stream = audio_streams[0]
            if not str(stream.get("codec_name", "")).startswith("pcm_"):
                errors.append("narration WAV must use uncompressed PCM audio")
            if int(stream.get("sample_rate", 0)) != 48000:
                errors.append("narration WAV sample rate must be 48000 Hz")
            if int(stream.get("channels", 0)) not in (1, 2):
                errors.append("narration WAV must be mono or stereo")
        try:
            audio_duration_ms = round(float(audio_metadata["format"]["duration"]) * 1000)
            if isinstance(duration_ms, int) and abs(audio_duration_ms - duration_ms) > 250:
                errors.append(
                    f"narration duration ({audio_duration_ms}ms) must match "
                    f"project duration ({duration_ms}ms) within 250ms"
                )
        except (KeyError, TypeError, ValueError):
            errors.append("ffprobe did not return a valid narration duration")
    elif audio_path is not None and audio_path.is_file():
        errors.append("audio metadata was not provided; run the validator with ffprobe")

    subtitles = data.get("subtitles")
    if not isinstance(subtitles, dict):
        errors.append("subtitles object is required")
        subtitles = {}
    if subtitles.get("language") != "ar":
        errors.append("subtitles.language must be 'ar'")
    if subtitles.get("direction") != "rtl":
        errors.append("subtitles.direction must be 'rtl'")
    if subtitles.get("diacritics") != "none":
        errors.append("subtitles.diacritics must be 'none'; keep diacritics in narration only")

    cues = subtitles.get("cues")
    if not isinstance(cues, list) or not cues:
        errors.append("subtitles.cues must be a non-empty array")
        cues = []

    previous_start = -1
    previous_end = -1
    for index, cue in enumerate(cues):
        prefix = f"subtitles.cues[{index}]"
        if not isinstance(cue, dict):
            errors.append(f"{prefix} must be an object")
            continue
        start_ms = cue.get("startMs")
        end_ms = cue.get("endMs")
        text = cue.get("text")
        if not isinstance(start_ms, int) or not isinstance(end_ms, int):
            errors.append(f"{prefix} startMs and endMs must be integer milliseconds")
            continue
        if start_ms < 0 or end_ms <= start_ms:
            errors.append(f"{prefix} must have a positive, non-negative time interval")
        if isinstance(duration_ms, int) and end_ms > duration_ms:
            errors.append(f"{prefix} ends after project duration")
        if start_ms < previous_start:
            errors.append(f"{prefix} cues must be sorted by startMs")
        if start_ms < previous_end:
            errors.append(f"{prefix} overlaps the previous subtitle cue")
        previous_start, previous_end = start_ms, end_ms
        if not isinstance(text, str) or not text.strip():
            errors.append(f"{prefix}.text must not be empty")
            continue
        if len(text) > 60:
            errors.append(f"{prefix}.text exceeds the 60-character subtitle limit")
        if not any("\u0600" <= char <= "\u06FF" for char in text):
            errors.append(f"{prefix}.text must contain Arabic script")
        if any(is_arabic_diacritic(char) for char in text):
            errors.append(f"{prefix}.text contains Arabic diacritics; subtitles must be unvowelled")

    return errors


def validate_project(project_file: Path, ffprobe: str = "ffprobe") -> list[str]:
    try:
        data = json.loads(project_file.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        return [f"cannot read project JSON: {exc}"]
    if not isinstance(data, dict):
        return ["project JSON root must be an object"]

    audio = data.get("audio", {})
    audio_file = audio.get("file") if isinstance(audio, dict) else None
    audio_metadata = None
    if isinstance(audio_file, str):
        audio_path = (project_file.parent / audio_file).resolve()
        if audio_path.is_file():
            try:
                audio_metadata = probe_audio(audio_path, ffprobe)
            except (OSError, RuntimeError, json.JSONDecodeError) as exc:
                return [f"cannot inspect narration WAV: {exc}"]
    return validate_project_data(data, project_file.parent, audio_metadata)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path, help="Path to project.json")
    parser.add_argument("--ffprobe", default="ffprobe", help="FFprobe executable")
    args = parser.parse_args()

    errors = validate_project(args.project, args.ffprobe)
    if errors:
        print("AUDIO/SUBTITLE VALIDATION: FAILED")
        for error in errors:
            print(f"- {error}")
        return 1

    print("AUDIO/SUBTITLE VALIDATION: PASSED")
    print(f"Project: {args.project}")
    print("Checks: local PCM WAV, 48kHz, duration alignment, Arabic RTL captions, no subtitle diacritics, ordered non-overlapping cues.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
