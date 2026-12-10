#!/usr/bin/env python3
"""Validate deterministic motion-scene timeline data."""
import json, sys
from pathlib import Path

def validate(data):
    errors=[]
    if data.get("schemaVersion")!="1.0": errors.append("schemaVersion must be 1.0")
    if data.get("direction")!="rtl": errors.append("direction must be rtl")
    if (data.get("width"),data.get("height"),data.get("fps"))!=(1920,1080,30): errors.append("expected 1920x1080 at 30fps")
    duration=data.get("durationMs")
    if not isinstance(duration,int) or duration<=0: errors.append("durationMs must be positive")
    events=data.get("events")
    if not isinstance(events,list) or not events: errors.append("events must be a non-empty array")
    ids=set()
    for i,event in enumerate(events or []):
        if event.get("id") in ids: errors.append(f"events[{i}] duplicate id")
        ids.add(event.get("id"))
        start,end=event.get("startMs"),event.get("endMs")
        if not isinstance(start,int) or not isinstance(end,int) or start<0 or end<=start: errors.append(f"events[{i}] invalid interval")
        elif isinstance(duration,int) and end>duration: errors.append(f"events[{i}] exceeds duration")
        if not event.get("target"): errors.append(f"events[{i}] missing target")
    cues=data.get("subtitleCues")
    if not isinstance(cues,list) or not cues: errors.append("subtitleCues must be non-empty")
    last_end=-1
    for i,cue in enumerate(cues or []):
        start,end=cue.get("startMs"),cue.get("endMs")
        if not isinstance(start,int) or not isinstance(end,int) or start<0 or end<=start: errors.append(f"subtitleCues[{i}] invalid interval"); continue
        if start<last_end: errors.append(f"subtitleCues[{i}] overlaps or is out of order")
        if isinstance(duration,int) and end>duration: errors.append(f"subtitleCues[{i}] exceeds duration")
        if not isinstance(cue.get("text"),str) or not cue["text"].strip(): errors.append(f"subtitleCues[{i}] empty text")
        elif any(0x64B<=ord(ch)<=0x65F or ord(ch)==0x670 for ch in cue["text"]): errors.append(f"subtitleCues[{i}] contains diacritics")
        last_end=end
    return errors

if __name__=="__main__":
    path=Path(sys.argv[1]); data=json.loads(path.read_text(encoding="utf-8")); errors=validate(data)
    if errors:
        print("MOTION TIMELINE: FAILED"); print("\n".join("- "+e for e in errors)); raise SystemExit(1)
    print("MOTION TIMELINE: PASSED")
