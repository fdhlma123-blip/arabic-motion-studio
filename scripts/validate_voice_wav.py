#!/usr/bin/env python3
"""Validate a supplied narration WAV against a compiled project's duration."""
import json, subprocess, sys
from pathlib import Path
def probe(path):
    result=subprocess.run(["ffprobe","-v","error","-select_streams","a:0","-show_entries","stream=codec_name,sample_rate,channels,sample_fmt","-show_entries","format=duration","-of","json",str(path)],check=True,capture_output=True,text=True)
    data=json.loads(result.stdout)
    if not data.get("streams"): raise ValueError("WAV has no audio stream")
    return data["streams"][0],float(data["format"]["duration"])
def main():
    if len(sys.argv)!=3: raise SystemExit("Usage: validate_voice_wav.py <voice.wav> <compiled-project.json>")
    voice,project=Path(sys.argv[1]),Path(sys.argv[2])
    if not voice.is_file(): raise SystemExit("Voice asset not found: "+str(voice))
    stream,duration=probe(voice); data=json.loads(project.read_text(encoding="utf-8")); expected=data["durationMs"]/1000
    failures=[]
    if stream.get("codec_name")!="pcm_s16le": failures.append("voice must be PCM signed 16-bit WAV")
    if stream.get("sample_rate")!="48000": failures.append("voice sample rate must be 48000 Hz")
    if stream.get("channels") not in ("1","2"): failures.append("voice must be mono or stereo")
    if abs(duration-expected)>0.25: failures.append("voice duration differs from project by more than 250ms")
    if failures:
        print("VOICE WAV VALIDATION: FAILED"); print("\n".join("- "+x for x in failures)); raise SystemExit(1)
    print("VOICE WAV VALIDATION: PASSED")
    print(json.dumps({"codec":stream["codec_name"],"sampleRate":stream["sample_rate"],"channels":stream["channels"],"durationSeconds":duration,"projectDurationSeconds":expected},indent=2))
if __name__=="__main__": main()
