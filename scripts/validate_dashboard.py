#!/usr/bin/env python3
"""Small dependency-free smoke checks for the static dashboard."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
HTML_FILE = ROOT / "index.html"
source = HTML_FILE.read_text(encoding="utf-8")

class DashboardParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.views = []
        self.go_targets = []
        self.copy_targets = []
        self.inline_scripts = []
        self._in_script = False
        self._script = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if "data-view" in attrs:
            self.views.append(attrs["data-view"])
        if "data-go" in attrs:
            self.go_targets.append(attrs["data-go"])
        if "data-copy" in attrs:
            self.copy_targets.append(attrs["data-copy"])
        if tag == "script":
            if attrs.get("src"):
                raise AssertionError("Dashboard should remain self-contained; external scripts are not expected.")
            self._in_script = True
            self._script = []

    def handle_endtag(self, tag):
        if tag == "script" and self._in_script:
            self.inline_scripts.append("".join(self._script))
            self._in_script = False
            self._script = []

    def handle_data(self, data):
        if self._in_script:
            self._script.append(data)

parser = DashboardParser()
parser.feed(source)
parser.close()

assert "<title>" in source and "viewport" in source, "Missing title or responsive viewport metadata."
assert len(parser.ids) == len(set(parser.ids)), "Duplicate HTML id attributes found."
known_ids = set(parser.ids)
for target in parser.views + parser.go_targets + parser.copy_targets:
    assert target in known_ids, f"Dashboard control points to missing target: {target}"
assert {"overview", "research", "ideas", "scripts", "production", "seo", "analytics", "settings"}.issubset(known_ids), "A required dashboard section is missing."
assert parser.inline_scripts, "No inline dashboard logic found."

with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as js_file:
    js_file.write("\n".join(parser.inline_scripts))
    js_file.flush()
    result = subprocess.run(["node", "--check", js_file.name], capture_output=True, text=True)
    if result.returncode:
        raise SystemExit(result.stderr or result.stdout)

print("Dashboard smoke checks passed: navigation targets, unique IDs, required sections, and JavaScript syntax.")
