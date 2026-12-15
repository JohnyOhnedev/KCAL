#!/usr/bin/env python3
"""Validate the expanded pantry (inline D calls + tools/packs/*.py) against data.js.

Run from the repo root:
    python android-native/tools/check_packs.py
Prints entry count plus any id/name collisions with the hand-curated core data.js.
Exits non-zero if there are collisions.
"""
import importlib.util
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = pathlib.Path(__file__).resolve().parent


def main():
    spec = importlib.util.spec_from_file_location("expand_foods", HERE / "expand_foods.py")
    mod = importlib.util.module_from_spec(spec)
    try:
        spec.loader.exec_module(mod)
    except Exception as exc:  # duplicate id/name or unknown profile inside packs
        print("PACK ERROR:", repr(exc))
        return 1
    src = (ROOT / "data.js").read_text(encoding="utf-8")
    core_ids = set(re.findall(r'\{id:"([^"]+)"', src))
    core_names = {n.strip().lower() for n in re.findall(r'name:"([^"]+)"', src)}
    id_overlap = sorted({e["id"] for e in mod.entries} & core_ids)
    name_overlap = sorted({e["name"].strip().lower() for e in mod.entries} & core_names)
    print(f"new entries: {len(mod.entries)}")
    print(f"id collisions with core: {id_overlap}")
    print(f"name collisions with core: {name_overlap}")
    if id_overlap or name_overlap:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
