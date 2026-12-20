#!/usr/bin/env python3
"""Add syntax highlighting to <pre><code> blocks inside an EPUB archive."""

from __future__ import annotations

import html
import os
import re
import sys
import tempfile
import zipfile

from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name
from pygments.util import ClassNotFound

CODE_BLOCK_RE = re.compile(
    r'(<pre[^>]*>\s*<code[^>]*class="[^"]*language-([A-Za-z0-9_+-]+)[^"]*"[^>]*>)(.*?)(</code>\s*</pre>)',
    re.DOTALL,
)

FORMATTER = HtmlFormatter(nowrap=True, noclasses=False)


def _highlight_match(match: re.Match[str]) -> str:
    open_tag, lang, escaped_code, close_tag = match.groups()
    if lang.lower() in {"text", "txt", "plain", "plaintext"}:
        return match.group(0)
    try:
        lexer = get_lexer_by_name(lang, stripnl=False)
    except ClassNotFound:
        return match.group(0)

    raw_code = html.unescape(escaped_code)
    highlighted = highlight(raw_code, lexer, FORMATTER)
    return f"{open_tag}{highlighted}{close_tag}"


def highlight_epub(epub_path: str) -> None:
    updated_blocks = 0
    target_dir = os.path.dirname(os.path.abspath(epub_path))
    fd, tmp_path = tempfile.mkstemp(suffix=".epub", dir=target_dir)
    os.close(fd)

    try:
        with zipfile.ZipFile(epub_path, "r") as zin, zipfile.ZipFile(tmp_path, "w") as zout:
            for item in zin.infolist():
                data = zin.read(item.filename)
                if item.filename.endswith((".xhtml", ".html")):
                    text = data.decode("utf-8")
                    new_text, count = CODE_BLOCK_RE.subn(_highlight_match, text)
                    updated_blocks += count
                    data = new_text.encode("utf-8")
                compress = zipfile.ZIP_STORED if item.filename == "mimetype" else item.compress_type
                zout.writestr(item, data, compress_type=compress)
        os.replace(tmp_path, epub_path)
    except Exception:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
        raise

    print(f"Highlighted {updated_blocks} code blocks in {epub_path}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(f"Usage: {sys.argv[0]} <path-to-epub>", file=sys.stderr)
        sys.exit(2)
    highlight_epub(sys.argv[1])
