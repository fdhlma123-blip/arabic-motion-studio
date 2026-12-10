#!/usr/bin/env python3
"""Phase 1 repository foundation checks; intentionally does not render video."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = [
    "AGENTS.md",
    "README.md",
    "docs/ARCHITECTURE.md",
    "docs/PRODUCTION.md",
    "docs/LICENSES.md",
    "docs/QA.md",
    ".agents/skills/motion-director/SKILL.md",
    ".agents/skills/motion-graphics/SKILL.md",
    ".agents/skills/arabic-video/SKILL.md",
    ".agents/skills/video-qa/SKILL.md",
    "scripts/preflight.py",
    ".github/workflows/preflight.yml",
]

def main() -> int:
    errors = []
    for relative in REQUIRED:
        path = ROOT / relative
        if not path.is_file():
            errors.append(f"Missing required file: {relative}")
            continue
        if path.stat().st_size == 0:
            errors.append(f"Empty required file: {relative}")

    for relative in REQUIRED:
        if "/SKILL.md" not in relative:
            continue
        path = ROOT / relative
        if not path.is_file():
            continue
        content = path.read_text(encoding="utf-8")
        match = re.match(r"\A---\s*\n(.*?)\n---\s*\n", content, re.S)
        if not match:
            errors.append(f"Missing YAML frontmatter: {relative}")
            continue
        frontmatter = match.group(1)
        if not re.search(r"(?m)^name:\s*\S+", frontmatter):
            errors.append(f"Missing skill name: {relative}")
        if not re.search(r"(?m)^description:\s*.+", frontmatter):
            errors.append(f"Missing skill description: {relative}")

    agents = ROOT / "AGENTS.md"
    if agents.is_file():
        text = agents.read_text(encoding="utf-8")
        for phrase in ("RTL", "GitHub Actions", "Definition of done", "licenses"):
            if phrase.lower() not in text.lower():
                errors.append(f"AGENTS.md is missing required policy: {phrase}")

    if errors:
        print("PREFLIGHT: FAILED")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"PREFLIGHT: PASSED ({len(REQUIRED)} required files checked)")
    print("Scope: Phase 1 repository foundations only; no video render performed.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
