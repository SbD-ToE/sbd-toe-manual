"""Translatable labels of mermaid diagrams: scanner, prepare/assemble and equivalence."""

from __future__ import annotations

import json
import sys
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))

import equivalence  # noqa: E402
import fingerprint  # noqa: E402
import mermaid_labels as ml  # noqa: E402
import translate  # noqa: E402

FLOW = """flowchart TD
    %% comentário
    subgraph FASE["Fase de desenho"]
        A[Decisão de adoptar] --> B("Modelo de ameaças")
        B --> C{Aceite?}
        C -->|Sim| D([Registo])
        C -->|"Não, rever"| A
        D -.revisão anual.-> A
        D -- escala --> E[(Base de dados)]
        E --> F{{Hexágono}} & G>Bandeira] & H[[Sub-rotina]] & I((Círculo))
    end
    subgraph "Título solto"
        J[/Entrada/]
    end
    subgraph Cliente
        K[Browser]
    end
    style A fill:#fff
    classDef pessoa fill:#eee
    class A pessoa
    K["Linha 1<br/>linha 2"] --> L[auth.exemplo.com \\nAPI REST]"""

GANTT = """gantt
    title Plano: Fintech vs Banco
    dateFormat YYYY-MM-DD
    section Fintech (12 meses)
    Fundação rápida           :f1, 2025-01-01, 60d
    Conformidade              :milestone, f2, after f1, 0d"""


def texts(content: str):
    return [(l.kind, content[l.start : l.end]) for l in ml.labels(content)]


class ScannerTests(unittest.TestCase):
    def test_flowchart_label_forms(self):
        self.assertEqual(
            texts(FLOW),
            [
                ("subgraph", "Fase de desenho"),
                ("node", "Decisão de adoptar"),
                ("node", "Modelo de ameaças"),
                ("node", "Aceite?"),
                ("edge", "Sim"),
                ("node", "Registo"),
                ("edge", "Não, rever"),
                ("edge_text", "revisão anual"),
                ("edge_text", "escala"),
                ("node", "Base de dados"),
                ("node", "Hexágono"),
                ("node", "Bandeira"),
                ("node", "Sub-rotina"),
                ("node", "Círculo"),
                ("subgraph", "Título solto"),
                ("node", "Entrada"),
                ("node", "Browser"),
                ("node", "Linha 1<br/>linha 2"),
                ("node", "auth.exemplo.com \\nAPI REST"),
            ],
        )

    def test_bare_subgraph_is_reported_not_offered(self):
        self.assertEqual(ml.bare_subgraphs(FLOW), ["subgraph Cliente"])
        self.assertNotIn("Cliente", [t for _k, t in texts(FLOW)])

    def test_gantt_labels(self):
        self.assertEqual(
            texts(GANTT),
            [("title", "Plano: Fintech vs Banco"), ("section", "Fintech (12 meses)"), ("task", "Fundação rápida"), ("task", "Conformidade")],
        )

    def test_init_directive_and_unsupported_types(self):
        self.assertEqual(ml.diagram_type("%%{init: {'theme':'base'}}%%\nflowchart LR\n  A[x]"), "flowchart")
        self.assertEqual(ml.labels("sequenceDiagram\n  A->>B: olá"), [])

    def test_skeleton_ignores_labels_but_not_structure(self):
        translated = FLOW.replace("Decisão de adoptar", "Decision to adopt").replace("revisão anual", "annual review")
        self.assertEqual(ml.skeleton(FLOW), ml.skeleton(translated))
        self.assertNotEqual(ml.skeleton(FLOW), ml.skeleton(FLOW.replace("B --> C", "B -.-> C")))
        self.assertNotEqual(ml.skeleton(FLOW), ml.skeleton(FLOW.replace("--> B(", "--> Z(")))

    def test_delimiter_problems(self):
        self.assertEqual(ml.delimiter_problems("Aceite?", "Accepted?", ml.FLOWCHART_DELIMS), [])
        self.assertEqual(ml.delimiter_problems("Aceite?", "Accepted] ?", ml.FLOWCHART_DELIMS), ["']'"])
        self.assertEqual(ml.delimiter_problems("revisão", "review -> renew", ml.FLOWCHART_DELIMS), ["'>'", "'->'"])


DOC = "---\nid: p\ntitle: Página\n---\n\n# Diagrama\n\nTexto antes.\n\n```mermaid\n" + FLOW + "\n```\n\n```python\n# comentário\nx = 1\n```\n"


def job_for(text: str, registry=None) -> dict:
    job = translate.build_job(text=text, rel="p.md", source_locale="pt", target_locale="en", registry=registry,
                              terms_sha256=None, prompt_sha256="x", source_commit=None)
    return json.loads(translate.dump_job(job))


def identity(job: dict, **overrides) -> dict:
    out = {}
    for seg in job["segments"]:
        for unit in ([seg] if "text" in seg else []) + seg.get("cells", []) + seg.get("fields", []):
            if unit["id"] in job["units"]:
                out[unit["id"]] = unit["text"]
    out.update(overrides)
    return out


class PrepareAssembleTests(unittest.TestCase):
    def setUp(self):
        self.job = job_for(DOC)
        self.block = next(s for s in self.job["segments"] if s["kind"] == "code_block" and s.get("lang") == "mermaid")
        self.cells = {translate.restore(c["text"], c["protected"]): c for c in self.block["cells"]}

    def test_mermaid_labels_are_units_and_other_code_is_not(self):
        self.assertEqual(len(self.block["cells"]), 19)
        self.assertTrue(all(c["id"] in self.job["units"] for c in self.block["cells"]))
        python = next(s for s in self.job["segments"] if s["kind"] == "code_block" and s is not self.block)
        self.assertNotIn("cells", python)

    def test_breaks_and_tags_are_protected(self):
        br = self.cells["Linha 1<br/>linha 2"]
        self.assertEqual([p["text"] for p in br["protected"]], ["<br/>"])
        nl = self.cells["auth.exemplo.com \\nAPI REST"]
        self.assertIn({"marker": "⟦P0⟧", "kind": "mermaid_escape", "text": "\\n"}, nl["protected"])

    def test_assemble_translates_labels_and_stays_equivalent(self):
        tr = identity(self.job, **{
            self.cells["Decisão de adoptar"]["id"]: "Decision to adopt",
            self.cells["Não, rever"]["id"]: "No, review",
            self.cells["revisão anual"]["id"]: "annual review",
            self.cells["Fase de desenho"]["id"]: "Design phase",
            self.cells["Linha 1<br/>linha 2"]["id"]: "Line 1⟦P0⟧line 2",
        })
        _with, text, problems = translate.assemble_text(self.job, tr, {"source_sha256": "x"})
        self.assertEqual(problems, [])
        for expected in ('A[Decision to adopt]', 'C -->|"No, review"| A', "D -.annual review.-> A", 'subgraph FASE["Design phase"]', 'K["Line 1<br/>line 2"]'):
            self.assertIn(expected, text)
        self.assertEqual(equivalence.compare_fingerprints(fingerprint.fingerprint_text(DOC, "p.md"), fingerprint.fingerprint_text(text, "p.md")), [])

    def test_label_that_would_change_the_diagram_is_rejected(self):
        tr = identity(self.job, **{self.cells["Aceite?"]["id"]: "Accepted]?"})
        _with, _text, problems = translate.assemble_text(self.job, tr, {"source_sha256": "x"})
        self.assertEqual(len(problems), 1)
        self.assertIn("mermaid label changes the count of ']'", problems[0])

    def test_blocked_label_gets_pending_comment_before_the_block(self):
        registry = {"terms": [{"key": "registo", "state": "pending", "pt": "registo", "pt_variants": [], "en": "record", "en_variants": [],
                               "pending_reason": "polysemy", "blocks_translation": True, "owner": "manual-agent"}]}
        job = job_for(DOC, registry)
        block = next(s for s in job["segments"] if s["kind"] == "code_block" and s.get("lang") == "mermaid")
        blocked = [c for c in block["cells"] if c["blocked_by"]]
        self.assertEqual([translate.restore(c["text"], c["protected"]) for c in blocked], ["Registo"])
        _with, text, problems = translate.assemble_text(job, identity(job), {"source_sha256": "x"})
        self.assertEqual(problems, [])
        self.assertIn("<!-- i18n:pending key=registo -->\n```mermaid", text)


class EquivalenceTests(unittest.TestCase):
    def fp(self, text):
        return fingerprint.fingerprint_text(text, "p.md")

    def test_changed_structure_diverges(self):
        changed = DOC.replace("B --> C", "B -.-> C")
        dims = [d["dimension"] for d in equivalence.compare_fingerprints(self.fp(DOC), self.fp(changed))]
        self.assertEqual(dims, ["code_blocks.sha256"])

    def test_other_code_still_compared_verbatim(self):
        changed = DOC.replace("x = 1", "x = 2")
        dims = [d["dimension"] for d in equivalence.compare_fingerprints(self.fp(DOC), self.fp(changed))]
        self.assertEqual(dims, ["code_blocks.sha256"])

    def test_label_count_in_fingerprint(self):
        blocks = self.fp(DOC)["code_blocks"]
        self.assertEqual([(b["lang"], b["labels"]) for b in blocks], [("mermaid", 19), ("python", 0)])


if __name__ == "__main__":
    unittest.main()
