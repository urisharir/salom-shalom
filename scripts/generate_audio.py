#!/usr/bin/env python3
"""
Pre-generates natural neural MP3 audio clips for every Uzbek & Hebrew letter, word,
and phrase in Salom · Shalom using Microsoft Edge Neural TTS (`edge-tts`).

Zero runtime cost: run once whenever you add new words to js/data/lexicon.js or alphabets!
Voices:
  - Uzbek:  uz-UZ-MadinaNeural (or uz-UZ-SardorNeural)
  - Hebrew: he-IL-HilaNeural   (or he-IL-AvriNeural)
"""

import argparse
import asyncio
import os
import re
import sys

SAFE_ID_RE = re.compile(r"^[a-z0-9_]+$")

PROJECT_ROOT = os.path.realpath(os.path.join(os.path.dirname(__file__), ".."))
AUDIO_ROOT = os.path.realpath(os.path.join(PROJECT_ROOT, "assets", "audio"))


def extract_alphabet_items(js_path: str):
    """Extracts (id, ttsText) tuples from alphabetUz.js or alphabetHe.js."""
    with open(js_path, "r", encoding="utf-8") as f:
        text = f.read()

    items = []
    # Match each object block containing id and ttsText
    blocks = re.split(r"\n\s*\{\s*\n", text)
    for block in blocks:
        m_id = re.search(r"id:\s*'([a-z0-9_]+)'", block)
        m_tts = re.search(r"ttsText:\s*'([^']+)'", block)
        if m_id and m_tts:
            items.append((m_id.group(1), m_tts.group(1)))
    return items


# Microsoft he-IL-HilaNeural is trained on normal unvoweled Israeli Hebrew (ktiv male) and
# frequently mispronounces niqqud/dagesh (e.g. תּוֹדָה -> "te-vo-DA", הַיּוֹם -> "HA-yom").
# Therefore lexicon clips default to `plain` Hebrew, with dagesh-free overrides ONLY for
# true homographs that are ambiguous without niqqud.
HE_LEXICON_TTS_OVERRIDES = {
    "w_name": "שֵׁם",
    "w_there": "שָׁם",
    "w_at": "אַתְ",
    "w_book": "סֵפֶר",
    "w_fever": "חֹם",
    "w_non": "לֶחֶם",
    "p_i_want_bread": "אני רוצה לֶחֶם",
    "w_morning": "בֹּקֶר",
    "w_pharmacy": "בית מִרְקַחַת",
    "p_once_a_day": "פעם בַּיוֹם",
    # Extended lexicon (Units 7–16) homograph disambiguations (dagesh-free wherever possible)
    "n_6": "שֵׁשׁ",
    "n_7": "שֶׁבַע",
    "w_here": "פֹּה",
    "w_food": "אוֹכֶל",
    "w_v_eat": "אוֹכֵל",
    "w_neighbor": "שָׁכֵן",
    "w_old": "יָשָׁן",
    "w_v_sleep": "יָשֵׁן",
    "w_white": "לָבָן",
    "w_hungry": "רָעֵב",
    "w_thirsty": "צָמֵא",
    "w_other": "אַחֵר",
    "w_if": "אִם",
    "w_v_speak": "מֶדַבֵּר",
    "w_husband": "בַּעַל",  # Hand-tuned declarative BA-al preserved in assets/audio/he/w_husband.m4a
    "p_sign_here": "בבקשה תחתום פֹּה",
    "p_is_it_far": "זה רחוק מִפֹּה?",
}


def extract_lexicon_items(js_paths):
    """Extracts (id, uz_text, he_text) tuples from one or more lexicon JS files."""
    if isinstance(js_paths, str):
        js_paths = [js_paths]
    items = []
    for js_path in js_paths:
        if not os.path.exists(js_path):
            continue
        with open(js_path, "r", encoding="utf-8") as f:
            text = f.read()

        blocks = re.split(r"\n\s*\{\s*\n", text)
        for block in blocks:
            m_id = re.search(r"id:\s*'([a-z0-9_]+)'", block)
            m_uz = re.search(r"uz:\s*\{\s*lat:\s*'([^']+)'", block)
            m_he_plain = re.search(r"he:\s*\{[^}]*plain:\s*'([^']+)'", block)
            if m_id and m_uz and m_he_plain:
                item_id = m_id.group(1)
                uz_clean = m_uz.group(1).replace("...", "")
                he_raw = HE_LEXICON_TTS_OVERRIDES.get(item_id, m_he_plain.group(1))
                he_clean = he_raw.replace("...", "")
                items.append((item_id, uz_clean, he_clean))
    return items


def extract_dialogue_lines(js_path: str):
    """Extracts (id, voice_gender, uz_text, he_text) tuples from dialogues.js."""
    if not os.path.exists(js_path):
        return []
    with open(js_path, "r", encoding="utf-8") as f:
        text = f.read()

    items = []
    blocks = re.split(r"\n\s*\{\s*\n", text)
    for block in blocks:
        m_id = re.search(r"id:\s*'(d_[a-z0-9_]+)'", block)
        m_voice = re.search(r"voice:\s*'([mf])'", block)
        # Anchor to newline so we never match speaker: { ..., uz: { lat: '...' } }
        m_uz = re.search(r"\n\s*uz:\s*\{\s*lat:\s*'([^']+)'", block)
        m_he_plain = re.search(r"\n\s*he:\s*\{[^}]*plain:\s*'([^']+)'", block)
        if m_id and m_voice and m_uz and m_he_plain:
            items.append((m_id.group(1), m_voice.group(1), m_uz.group(1), m_he_plain.group(1)))
    return items


def safe_output_path(lang: str, item_id: str) -> str:
    if lang not in ("uz", "he"):
        raise ValueError(f"Unsupported language directory: {lang}")
    if not SAFE_ID_RE.match(item_id):
        raise ValueError(f"Unsafe audio ID: {item_id}")
    lang_dir = os.path.realpath(os.path.join(AUDIO_ROOT, lang))
    if not lang_dir.startswith(AUDIO_ROOT + os.sep):
        raise ValueError("Resolved language directory escapes audio root")
    os.makedirs(lang_dir, exist_ok=True)
    out_path = os.path.realpath(os.path.join(lang_dir, f"{item_id}.mp3"))
    if not out_path.startswith(lang_dir + os.sep):
        raise ValueError("Resolved output path escapes language directory")
    return out_path


async def synthesize_one(edge_tts, text: str, voice: str, out_path: str, sem: asyncio.Semaphore, force: bool):
    if os.path.exists(out_path) and os.path.getsize(out_path) <= 512:
        try:
            os.remove(out_path)
        except OSError:
            pass
    if not force and os.path.exists(out_path) and os.path.getsize(out_path) > 512:
        return "skipped"
    tmp_path = out_path + ".tmp"
    async with sem:
        for attempt in range(3):
            try:
                communicate = edge_tts.Communicate(text=text, voice=voice, rate="-6%")
                await asyncio.wait_for(communicate.save(tmp_path), timeout=20.0)
                if os.path.exists(tmp_path) and os.path.getsize(tmp_path) > 512:
                    os.replace(tmp_path, out_path)
                    await asyncio.sleep(0.12)
                    return "ok"
            except Exception as exc:
                if os.path.exists(tmp_path):
                    try:
                        os.remove(tmp_path)
                    except OSError:
                        pass
                if attempt == 2:
                    return f"error: {exc}"
                await asyncio.sleep(1.5 * (attempt + 1))
    if os.path.exists(tmp_path):
        try:
            os.remove(tmp_path)
        except OSError:
            pass
    return "error: empty output"


async def main_async(args):
    try:
        import edge_tts  # type: ignore
    except ImportError:
        print("edge-tts is not installed. Run: python3 -m pip install edge-tts", file=sys.stderr)
        return 1

    uz_letters = extract_alphabet_items(os.path.join(PROJECT_ROOT, "js", "data", "alphabetUz.js"))
    he_letters = extract_alphabet_items(os.path.join(PROJECT_ROOT, "js", "data", "alphabetHe.js"))
    lexicon = extract_lexicon_items([
        os.path.join(PROJECT_ROOT, "js", "data", "lexicon.js"),
        os.path.join(PROJECT_ROOT, "js", "data", "lexiconExtra.js"),
    ])
    dialogue_lines = extract_dialogue_lines(os.path.join(PROJECT_ROOT, "js", "data", "dialogues.js"))

    jobs = []
    if not args.words_only:
        if args.lang in ("all", "uz"):
            for lid, txt in uz_letters:
                jobs.append(("uz", lid, txt, args.uz_voice))
        if args.lang in ("all", "he"):
            for lid, txt in he_letters:
                jobs.append(("he", lid, txt, args.he_voice))
    if not args.letters_only:
        for wid, uz_txt, he_txt in lexicon:
            if args.lang in ("all", "uz"):
                jobs.append(("uz", wid, uz_txt, args.uz_voice))
            if args.lang in ("all", "he"):
                jobs.append(("he", wid, he_txt, args.he_voice))
        for did, gender, uz_txt, he_txt in dialogue_lines:
            uz_v = args.uz_male_voice if gender == "m" else args.uz_voice
            he_v = args.he_male_voice if gender == "m" else args.he_voice
            if args.lang in ("all", "uz"):
                jobs.append(("uz", did, uz_txt, uz_v))
            if args.lang in ("all", "he"):
                jobs.append(("he", did, he_txt, he_v))

    if args.only_ids:
        want = set(args.only_ids.split(","))
        jobs = [j for j in jobs if j[1] in want]

    print(f"Preparing {len(jobs)} neural audio clips (lang={args.lang}, letters_only={args.letters_only}, words_only={args.words_only})...", flush=True)
    sem = asyncio.Semaphore(args.concurrency)

    ok_count = 0
    skip_count = 0
    err_count = 0
    done_count = 0
    total_jobs = len(jobs)

    async def run_job(lang, item_id, text, voice):
        nonlocal ok_count, skip_count, err_count, done_count
        # Preserve hand-tuned custom .m4a clips (e.g. he/he_lamed.m4a with true penultimate LA-med stress)
        custom_m4a = os.path.realpath(os.path.join(AUDIO_ROOT, lang, f"{item_id}.m4a"))
        if custom_m4a.startswith(AUDIO_ROOT + os.sep) and os.path.exists(custom_m4a) and os.path.getsize(custom_m4a) > 512:
            done_count += 1
            skip_count += 1
            return lang, item_id, "skipped"
        out_path = safe_output_path(lang, item_id)
        status = await synthesize_one(edge_tts, text, voice, out_path, sem, args.force)
        done_count += 1
        if status == "ok":
            ok_count += 1
        elif status == "skipped":
            skip_count += 1
        else:
            err_count += 1
            print(f"  [FAIL] {lang}/{item_id}: {status}", file=sys.stderr, flush=True)
        if done_count % 25 == 0 or done_count == total_jobs:
            print(f"  Progress: {done_count}/{total_jobs} (ok={ok_count}, skipped={skip_count}, fail={err_count})", flush=True)
        return lang, item_id, status

    await asyncio.gather(*(run_job(*j) for j in jobs))

    print(f"Done! Generated: {ok_count}, Skipped (existing): {skip_count}, Failed: {err_count}", flush=True)
    return 0 if err_count == 0 else 2


def main():
    parser = argparse.ArgumentParser(description="Generate neural TTS MP3 audio for Salom · Shalom")
    parser.add_argument("--uz-voice", default="uz-UZ-MadinaNeural", help="Edge TTS Uzbek female voice")
    parser.add_argument("--uz-male-voice", default="uz-UZ-SardorNeural", help="Edge TTS Uzbek male voice (dialogues)")
    parser.add_argument("--he-voice", default="he-IL-HilaNeural", help="Edge TTS Hebrew female voice")
    parser.add_argument("--he-male-voice", default="he-IL-AvriNeural", help="Edge TTS Hebrew male voice (dialogues)")
    parser.add_argument("--concurrency", type=int, default=2, help="Max concurrent TTS requests")
    parser.add_argument("--force", action="store_true", help="Regenerate even if MP3 already exists")
    parser.add_argument("--letters-only", action="store_true", help="Only generate/regenerate alphabet letter clips")
    parser.add_argument("--words-only", action="store_true", help="Only generate/regenerate lexicon word/phrase clips")
    parser.add_argument("--lang", choices=["all", "uz", "he"], default="all", help="Restrict generation to one language")
    parser.add_argument("--only-ids", default="", help="Comma-separated list of specific item IDs to generate")
    args = parser.parse_args()
    sys.exit(asyncio.run(main_async(args)))


if __name__ == "__main__":
    main()
