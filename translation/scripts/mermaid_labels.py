#!/usr/bin/env python3
"""Translatable labels of ``mermaid`` code blocks.

A ``mermaid`` block is code, but the words a reader sees in the rendered
diagram (node labels, edge labels, subgraph and gantt titles, gantt task
names) are prose. This module finds those labels so that

* ``translate.py`` can offer each label as a translatable unit and put the
  translation back in place, leaving the diagram's structure untouched; and
* ``fingerprint.py`` can hash the diagram's *skeleton* (the block with every
  label replaced by a placeholder), so ``equivalence.py`` checks that the
  source and the target draw the same diagram while their labels differ.

The scanner is deliberately conservative: it reads the label forms used in the
Manual and leaves anything it does not recognise as code (untranslated, and
hashed verbatim as part of the skeleton). Supported diagram types: ``flowchart``
/ ``graph`` and ``gantt``; any other type yields no labels.

Label forms (flowchart):

* node shapes after an id: ``A[t]``, ``A["t"]``, ``A(t)``, ``A([t])``,
  ``A[(t)]``, ``A[[t]]``, ``A((t))``, ``A{t}``, ``A{{t}}``, ``A>t]``,
  ``A[/t/]``, ``A[\\t\\]``;
* edge labels ``-->|t|`` / ``-->|"t"|`` and edge texts ``-. t .->``,
  ``-- t -->``, ``== t ==>``;
* subgraph titles ``subgraph id [t]``, ``subgraph id ["t"]``, ``subgraph "t"``.
  A bare ``subgraph Name`` is both the id and the title; it is not offered,
  since translating it would rename the id (see ``bare_subgraphs``).

Label forms (gantt): ``title t``, ``section t`` and the task name before ``:``.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import List, Optional, Tuple

PLACEHOLDER = "⟦L⟧"

# Characters whose count in a label must not change through translation: they
# delimit labels or statements, so a new one would change the diagram's parse.
FLOWCHART_DELIMS = '"[]{}()|<>;'
GANTT_DELIMS = '":#;'

_ID_RE = re.compile(r"[A-Za-z0-9_À-ÿ]+")
_OPENERS: Tuple[Tuple[str, str], ...] = (
    ("[[", "]]"), ("[(", ")]"), ("[/", "/]"), ("[\\", "\\]"), ("((", "))"), ("([", "])"), ("{{", "}}"),
    ("[", "]"), ("(", ")"), ("{", "}"), (">", "]"),
)
_EDGE_TEXT_RES = (
    re.compile(r"-\.(?![.\->])(?P<t>[^>|\n]*?)\.-+>"),
    re.compile(r"--(?![-.>])(?P<t>[^>|\n]*?)-{2,}>"),
    re.compile(r"==(?![=>])(?P<t>[^>|\n]*?)={2,}>"),
)
_FLOWCHART_SKIP = ("%%", "style ", "classDef ", "class ", "click ", "linkStyle ", "direction ")
_GANTT_SKIP = ("%%", "dateFormat", "axisFormat", "excludes", "includes", "todayMarker", "tickInterval", "weekday", "inclusiveEndDates", "topAxis")
_SUBGRAPH_RE = re.compile(r"^(?P<lead>\s*subgraph\s+)(?P<rest>.*?)\s*$")


@dataclass(frozen=True)
class Label:
    start: int  # offset in the block content
    end: int
    kind: str  # node · edge · edge_text · subgraph · title · section · task
    diagram: str  # flowchart · gantt

    @property
    def delims(self) -> str:
        return GANTT_DELIMS if self.diagram == "gantt" else FLOWCHART_DELIMS


def diagram_type(content: str) -> Optional[str]:
    """``flowchart``, ``gantt`` or ``None`` (unsupported / empty)."""
    for line in content.split("\n"):
        stripped = line.strip()
        if not stripped or stripped.startswith("%%"):
            continue
        word = stripped.split()[0]
        if word in ("flowchart", "graph"):
            return "flowchart"
        if word == "gantt":
            return "gantt"
        return None
    return None


def _trim(line: str, start: int, end: int) -> Tuple[int, int]:
    """Span without surrounding blanks and without one pair of surrounding quotes."""
    while start < end and line[start].isspace():
        start += 1
    while end > start and line[end - 1].isspace():
        end -= 1
    if end - start >= 2 and line[start] == '"' and line[end - 1] == '"':
        start += 1
        end -= 1
    return start, end


def _flowchart_line(line: str) -> Tuple[List[Tuple[int, int, str]], bool]:
    """(label spans in ``line``, bare subgraph?)."""
    stripped = line.strip()
    if not stripped or stripped == "end" or stripped.startswith(_FLOWCHART_SKIP) or stripped.split()[0] in ("flowchart", "graph"):
        return [], False
    sub = _SUBGRAPH_RE.match(line)
    if sub:
        rest_start = sub.start("rest")
        rest = sub.group("rest")
        if rest.startswith('"'):
            close = rest.find('"', 1)
            if close > 0:
                return [(rest_start + 1, rest_start + close, "subgraph")], False
            return [], False
        bracket = re.match(r"[^\s\[]+\s*\[", rest)
        if bracket and rest.endswith("]"):
            s, e = _trim(line, rest_start + bracket.end(), rest_start + len(rest) - 1)
            return [(s, e, "subgraph")], False
        return [], bool(rest)
    spans: List[Tuple[int, int, str]] = []
    i = 0
    n = len(line)
    while i < n:
        ch = line[i]
        if ch == "|":
            close = line.find("|", i + 1)
            if close < 0:
                break
            s, e = _trim(line, i + 1, close)
            if e > s:
                spans.append((s, e, "edge"))
            i = close + 1
            continue
        if ch in "-=":
            matched = False
            for pattern in _EDGE_TEXT_RES:
                m = pattern.match(line, i)
                if m and m.group("t").strip():
                    s, e = _trim(line, m.start("t"), m.end("t"))
                    spans.append((s, e, "edge_text"))
                    i = m.end()
                    matched = True
                    break
            if matched:
                continue
            i += 1
            continue
        id_match = _ID_RE.match(line, i)
        if id_match and (i == 0 or not _ID_RE.match(line[i - 1])):
            j = id_match.end()
            for opener, closer in _OPENERS:
                if line.startswith(opener, j):
                    body = j + len(opener)
                    if line.startswith('"', body):
                        quote = line.find('"', body + 1)
                        close = line.find(closer, quote + 1) if quote > 0 else -1
                        if quote > 0 and close >= 0:
                            if quote > body + 1:
                                spans.append((body + 1, quote, "node"))
                            i = close + len(closer)
                            break
                    else:
                        close = line.find(closer, body)
                        if close >= 0:
                            s, e = _trim(line, body, close)
                            if e > s:
                                spans.append((s, e, "node"))
                            i = close + len(closer)
                            break
            else:
                i = j
            continue
        i += 1
    return spans, False


def _gantt_line(line: str) -> List[Tuple[int, int, str]]:
    stripped = line.strip()
    if not stripped or stripped == "gantt" or stripped.startswith(_GANTT_SKIP):
        return []
    lead = len(line) - len(line.lstrip())
    for keyword, kind in (("title", "title"), ("section", "section")):
        if stripped.startswith(keyword + " "):
            s, e = _trim(line, lead + len(keyword) + 1, len(line))
            return [(s, e, kind)] if e > s else []
    colon = line.find(":")
    if colon > lead:
        s, e = _trim(line, lead, colon)
        return [(s, e, "task")] if e > s else []
    return []


def labels(content: str) -> List[Label]:
    """Labels of a mermaid block's content, in order of appearance."""
    kind = diagram_type(content)
    if kind is None:
        return []
    out: List[Label] = []
    offset = 0
    for line in content.split("\n"):
        spans = _gantt_line(line) if kind == "gantt" else _flowchart_line(line)[0]
        out.extend(Label(offset + s, offset + e, k, kind) for s, e, k in spans)
        offset += len(line) + 1
    return out


def bare_subgraphs(content: str) -> List[str]:
    """Bare ``subgraph Name`` lines (title = id, not offered for translation)."""
    if diagram_type(content) != "flowchart":
        return []
    return [line.strip() for line in content.split("\n") if _flowchart_line(line)[1]]


def skeleton(content: str) -> str:
    """The block with every label replaced by ``PLACEHOLDER``."""
    out = content
    for label in reversed(labels(content)):
        out = out[: label.start] + PLACEHOLDER + out[label.end :]
    return out


def delimiter_problems(source: str, target: str, delims: str) -> List[str]:
    """Delimiter characters whose count changes from ``source`` to ``target``,
    plus a new ``->`` (an arrow inside an edge text)."""
    problems = [repr(ch) for ch in delims if source.count(ch) != target.count(ch)]
    if source.count("->") != target.count("->"):
        problems.append("'->'")
    return problems
