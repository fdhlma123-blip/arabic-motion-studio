#!/usr/bin/env python3
"""Embed a project's JSON data as a local JS object for deterministic browser loading."""
import json
import sys
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit("usage: python scripts/embed_project.py path/to/project.json")

project_path = Path(sys.argv[1])
data = json.loads(project_path.read_text(encoding="utf-8"))
serialized = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
output = project_path.parent / "project-data.js"
output.write_text("window.__ARABIC_AUDIO_PROJECT = " + serialized + ";\n", encoding="utf-8")
print(f"Embedded project data: {output}")
