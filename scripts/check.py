"""Validate the static data contract. Never execute commands in catalog entries."""
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
from collections import Counter

root = Path(__file__).resolve().parents[1]
entries = json.loads((root / "docs/catalog.json").read_text(encoding="utf-8"))
allowed = {"github.com", "raw.githubusercontent.com", "jayrha.github.io", "docs.github.com", "learn.microsoft.com"}
ids = set()
for entry in entries:
    slug = entry["id"]
    assert re.fullmatch(r"[a-z0-9-]+", slug) and slug not in ids, slug
    ids.add(slug)
    for name in ("id", "title", "kind", "host", "summary", "url", "source", "mode"):
        assert isinstance(entry[name], str) and entry[name].strip(), (slug, name)
    for name in ("expected", "prompt", "tags", "download", "command"):
        assert isinstance(entry[name], str), (slug, name)
    assert entry["kind"] in {"Skill","Plugin","Agent","MCP","Bot","Tool","Library","Extension"}
    for url in (entry["url"], entry["download"]):
        if not url:
            continue
        parts = urlsplit(url)
        assert parts.scheme == "https" and parts.netloc in allowed, slug
        if entry["download"] == url:
            assert parts.path.startswith("/JayRHa/"), slug
    if entry["command"]:
        assert re.fullmatch(r"[a-zA-Z0-9 ./_-]+", entry["command"]), slug
assert {"prompt-optimizer", "microsoft-365-agent", "workday-cowork", "rollout-mcp"} <= ids
assert f"Explore {len(entries)}" in (root / "README.md").read_text()
assert f"Explore {len(entries)}" in (root / "docs/index.html").read_text()
print("Validated", len(entries), "entries", Counter(e["kind"] for e in entries))

cases = json.loads((root / "docs/cases.json").read_text(encoding="utf-8"))
skills = {x["id"] for x in entries if x["kind"] == "Skill" and "/m365-agent-toolkit/" in x["url"]}
assert len(cases) == len(skills) == 15
assert {x["skill"] for x in cases} == skills
for case in cases:
    for key in ("app", "context", "question", "title", "reason", "rubric"):
        assert isinstance(case[key], str) and case[key].strip()
    assert len(case["choices"]) == len(set(case["choices"])) == 2
    assert all(isinstance(s, str) and s.strip() for s in case["choices"])
    assert type(case["correct"]) is int and case["correct"] in (0, 1)
picks = [entry for entry in entries if "stars" in entry]
assert len(picks) == len({x["url"] for x in picks}) == 26
sources = (root / "RESEARCH.md").read_text(encoding="utf-8")
for pick in picks:
    assert pick["url"].startswith("https://github.com/") and pick["url"] + "/tree/" in sources
    assert type(pick["stars"]) is int and pick["stars"] > 0
    assert pick["reviewed"] == "2026-12-13" and pick["take"].strip()
print("Validated", len(cases), "cases and", len(picks), "GitHub picks")
