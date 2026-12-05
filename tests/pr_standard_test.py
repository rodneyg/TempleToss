import importlib.util
import pathlib
import os
import subprocess
import tempfile
import unittest


SCRIPT = pathlib.Path(os.environ.get("PR_STANDARD_SCRIPT", pathlib.Path(__file__).parents[1] / ".github/scripts/pr_standard.py"))
SPEC = importlib.util.spec_from_file_location("pr_standard", SCRIPT)
pr = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(pr)


def body(reasoning="Reasoning as of 2026-12-04 22:30 ET. Chosen for clarity.", extra=""):
    return f"""## Purpose\nPurpose sentence.\n\n## Alignment\nAlignment sentence.\n\n## Problem\nProblem sentence.\n\n## Before\nBefore sentence.\n\n## Now\nNow sentence.\n\n## Reasoning\n{reasoning}\n\n{extra}\nProof: Ran focused tests and checked output.\nREADME: updated\n"""


class PRStandardTests(unittest.TestCase):
    def test_empty_reasoning_fails(self):
        self.assertTrue(any("Reasoning" in e for e in pr.check_body(body("Reasoning as of 2026-12-04 22:30 ET."))))

    def test_readme_requires_added_entry_and_readme_file(self):
        base = f"{pr.WN_START}\n- 2026-12-01 old\n{pr.WN_END}"
        stale = f"{pr.WN_START}\n- 2026-12-01 old\n{pr.WN_END}"
        self.assertTrue(pr.check_readme(base, stale, ["game.js"], body(), []))
        self.assertTrue(pr.check_readme(base, stale, ["game.js", "README.md"], body(), []))
        added = f"{pr.WN_START}\n- 2026-12-03 fix(game): new entry\n- 2026-12-01 old\n{pr.WN_END}"
        self.assertEqual([], pr.check_readme(base, added, ["game.js", "README.md"], body(), []))

    def test_ui_fields_require_real_content(self):
        empty = body(extra="Screenshots:\nRecordings: TODO")
        self.assertEqual(2, sum("UI files changed" in e for e in pr.check_body(empty, ["index.html"])))
        filled = body(extra="Screenshots: Not applicable: no visual interface changed.\nRecordings: Not applicable: no interaction flow changed.")
        self.assertEqual([], [e for e in pr.check_body(filled, ["index.html"]) if "UI files changed" in e])

    def test_readme_reason_is_trimmed_and_at_least_eight_chars(self):
        self.assertTrue(any("README:" in e for e in pr.check_body(body(extra="README: not needed, abcdefg   "))))
        self.assertFalse(any("README:" in e for e in pr.check_body(body(extra="README: not needed, abcdefgh"))))

    def test_repo_requires_pr_number(self):
        result = subprocess.run(["python3", str(SCRIPT), "check", "--repo", "owner/repo"], text=True, capture_output=True)
        self.assertEqual(2, result.returncode)
        self.assertIn("--pr is required", result.stderr)


if __name__ == "__main__":
    unittest.main()
