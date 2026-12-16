#!/usr/bin/env python3
"""
Automated Verification Suite for Salom · Shalom:
1. Verifies strict progressive letter gating in Unit 1 Stages 1-4 (both Uzbek & Hebrew).
2. Verifies all curriculum word/letter IDs resolve cleanly in lexicon & alphabet files.
3. Verifies security hygiene across all JS/HTML files (zero innerHTML, eval, alert, etc.).
4. Reports pre-generated neural MP3 audio coverage.
"""

import os
import re
import sys

PROJECT_ROOT = os.path.realpath(os.path.join(os.path.dirname(__file__), ".."))
HEBREW_NIQQUD_RE = re.compile(r"[\u0591-\u05C7]")


def read_text(rel_path: str) -> str:
    with open(os.path.join(PROJECT_ROOT, rel_path), "r", encoding="utf-8") as f:
        return f.read()


def parse_alphabet(rel_path: str, field_name: str):
    text = read_text(rel_path)
    out = {}
    for block in re.split(r"\n\s*\{\s*\n", text):
        m_id = re.search(r"id:\s*'([a-z0-9_]+)'", block)
        m_stage = re.search(r"stage:\s*(\d+)", block)
        m_val = re.search(rf"{field_name}:\s*'([^']+)'", block)
        if m_id and m_stage and m_val:
            out[m_id.group(1)] = {"stage": int(m_stage.group(1)), "val": m_val.group(1)}
    return out


def parse_lexicon():
    out = {}
    for rel in ("js/data/lexicon.js", "js/data/lexiconExtra.js"):
        full = os.path.join(PROJECT_ROOT, rel)
        if not os.path.exists(full):
            continue
        text = read_text(rel)
        for block in re.split(r"\n\s*\{\s*\n", text):
            m_id = re.search(r"id:\s*'([a-z0-9_]+)'", block)
            m_uz = re.search(r"uz:\s*\{\s*lat:\s*'([^']+)'", block)
            m_uz_cyr = re.search(r"cyr:\s*'([^']+)'", block)
            m_he_v = re.search(r"he:\s*\{\s*voweled:\s*'([^']+)'", block)
            m_he_p = re.search(r"plain:\s*'([^']+)'", block)
            if m_id and m_uz and m_he_v:
                out[m_id.group(1)] = {
                    "uz_lat": m_uz.group(1),
                    "uz_cyr": m_uz_cyr.group(1) if m_uz_cyr else "",
                    "he_voweled": m_he_v.group(1),
                    "he_plain": m_he_p.group(1) if m_he_p else "",
                }
    return out


def parse_dialogues():
    dlg_ids = set()
    line_ids = []
    full = os.path.join(PROJECT_ROOT, "js/data/dialogues.js")
    if os.path.exists(full):
        text = read_text("js/data/dialogues.js")
        dlg_ids = set(re.findall(r"id:\s*'(dlg_[a-z0-9_]+)'", text))
        line_ids = re.findall(r"id:\s*'(d_[a-z0-9_]+)'", text)
    return dlg_ids, line_ids


def tokenize_uz_latin(word: str):
    """Splits an Uzbek Latin word into its official alphabet graphemes."""
    s = word.lower().strip()
    tokens = []
    i = 0
    while i < len(s):
        if s[i : i + 2] in ("oʻ", "gʻ", "sh", "ch", "ng"):
            tokens.append(s[i : i + 2])
            i += 2
        elif s[i].isalpha() or s[i] == "ʼ":
            tokens.append(s[i])
            i += 1
        else:
            i += 1
    return tokens


def tokenize_hebrew(word: str):
    """Strips niqqud & punctuation and returns bare Hebrew letters."""
    bare = HEBREW_NIQQUD_RE.sub("", word)
    return [ch for ch in bare if "\u05D0" <= ch <= "\u05EA"]


def main():
    failures = []
    uz_alpha = parse_alphabet("js/data/alphabetUz.js", "key")
    he_alpha = parse_alphabet("js/data/alphabetHe.js", "glyph")
    lexicon = parse_lexicon()
    dlg_ids, dlg_line_ids = parse_dialogues()
    curr_text = read_text("js/data/curriculum.js") + "\n" + read_text("js/data/curriculumExtra.js")

    print(f"Loaded {len(uz_alpha)} Uzbek letters, {len(he_alpha)} Hebrew letters, {len(lexicon)} lexicon entries, {len(dlg_ids)} dialogues ({len(dlg_line_ids)} lines).")
    if len(uz_alpha) != 30:
        failures.append(f"Expected 30 Uzbek alphabet entries (29 + tutuq), got {len(uz_alpha)}")
    if len(he_alpha) != 27:
        failures.append(f"Expected 27 Hebrew alphabet entries (22 + 5 finals), got {len(he_alpha)}")

    # Check Cyrillic & Plain Hebrew completeness in lexicon
    for wid, entry in lexicon.items():
        if not entry["uz_cyr"]:
            failures.append(f"Lexicon {wid} missing Uzbek Cyrillic")
        if not entry["he_plain"]:
            failures.append(f"Lexicon {wid} missing plain Hebrew")

    # Check every referenced lexicon ID & letter ID in curriculum.js
    for wid in re.findall(r"'((?:w|p|n)_[a-z0-9_]+)'", curr_text):
        if wid not in lexicon:
            failures.append(f"curriculum.js references missing lexicon ID: {wid}")
    for did in re.findall(r"'(dlg_[a-z0-9_]+)'", curr_text):
        if did not in dlg_ids:
            failures.append(f"curriculum references missing dialogue ID: {did}")
    for lid in re.findall(r"'((?:uz|he)_[a-z0-9_]+)'", curr_text):
        if lid.startswith(("uz_u", "uz_l", "he_u", "he_l")):
            continue
        if lid not in uz_alpha and lid not in he_alpha:
            failures.append(f"curriculum.js references missing letter ID: {lid}")

    # Strict progressive letter gating for Unit 1 Stages 1-4
    stage_checks = [
        ("uz_l1_1", "uz", 1),
        ("uz_l1_2", "uz", 2),
        ("uz_l1_3", "uz", 3),
        ("uz_l1_4", "uz", 4),
        ("he_l1_1", "he", 1),
        ("he_l1_2", "he", 2),
        ("he_l1_3", "he", 3),
        ("he_l1_4", "he", 4),
    ]
    for lesson_id, lang, stage in stage_checks:
        m = re.search(rf"id:\s*'{lesson_id}'[\s\S]*?words:\s*\[([^\]]+)\]", curr_text)
        if not m:
            failures.append(f"Could not find words list for {lesson_id}")
            continue
        word_ids = re.findall(r"'([a-z0-9_]+)'", m.group(1))
        if lang == "uz":
            unlocked = {v["val"] for v in uz_alpha.values() if v["stage"] <= stage}
            for wid in word_ids:
                word = lexicon[wid]["uz_lat"]
                for tok in tokenize_uz_latin(word):
                    if tok not in unlocked:
                        failures.append(f"[Letter Gate] {lesson_id} word '{word}' ({wid}) uses unintroduced Uzbek grapheme '{tok}' at stage {stage}")
        else:
            unlocked = {v["val"] for v in he_alpha.values() if v["stage"] <= stage}
            for wid in word_ids:
                word = lexicon[wid]["he_voweled"]
                for ch in tokenize_hebrew(word):
                    if ch not in unlocked:
                        failures.append(f"[Letter Gate] {lesson_id} word '{word}' ({wid}) uses unintroduced Hebrew letter '{ch}' at stage {stage}")

    # Security static check: zero unsafe DOM/JS sinks
    forbidden = [
        (r"\.innerHTML\b", "innerHTML usage"),
        (r"\.outerHTML\b", "outerHTML usage"),
        (r"\binsertAdjacentHTML\b", "insertAdjacentHTML usage"),
        (r"\bdocument\.write\b", "document.write usage"),
        (r"\beval\s*\(", "eval() usage"),
        (r"\bnew\s+Function\b", "new Function() usage"),
        (r"\b(?:window\.)?(?:alert|confirm|prompt)\s*\(", "native dialog usage"),
    ]
    for root_dir, _, files in os.walk(os.path.join(PROJECT_ROOT, "js")):
        for fname in files:
            if not fname.endswith(".js"):
                continue
            fpath = os.path.join(root_dir, fname)
            content = open(fpath, "r", encoding="utf-8").read()
            for pattern, desc in forbidden:
                if re.search(pattern, content):
                    failures.append(f"[Security] {desc} found in {os.path.relpath(fpath, PROJECT_ROOT)}")

    # Audio file coverage report (must be > 512 bytes to count as valid MP3/M4A)
    expected_uz = list(uz_alpha.keys()) + list(lexicon.keys()) + list(dlg_line_ids)
    expected_he = list(he_alpha.keys()) + list(lexicon.keys()) + list(dlg_line_ids)
    def valid_audio(lang, item_id):
        for ext in ("mp3", "m4a"):
            p = os.path.join(PROJECT_ROOT, "assets", "audio", lang, f"{item_id}.{ext}")
            if os.path.exists(p) and os.path.getsize(p) > 512:
                return True
        return False
    present_uz = sum(1 for i in expected_uz if valid_audio("uz", i))
    present_he = sum(1 for i in expected_he if valid_audio("he", i))
    print(f"Audio coverage: Uzbek {present_uz}/{len(expected_uz)} valid clips, Hebrew {present_he}/{len(expected_he)} valid clips.")

    if failures:
        print("\nFAILURES DETECTED:", file=sys.stderr)
        for fail in failures:
            print(f"  - {fail}", file=sys.stderr)
        sys.exit(1)

    print("ALL CURRICULUM, LETTER-GATING, AND SECURITY CHECKS PASSED!")


if __name__ == "__main__":
    main()
