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
