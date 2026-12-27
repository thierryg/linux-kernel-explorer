#!/usr/bin/env python3
"""Helper for the translations of the interface.

    translations.py update                 extracts the texts of the sources (lupdate)
    translations.py export LANG FILE       writes the texts to translate as a JSON list
    translations.py import LANG FILE       reads the list back, in the same order,
                                           or a JSON object {"source": "translation"}
    translations.py check                  verifies every language

A text with a number (%n) has a list of translations: one for each plural form of the
language. Russian has three (1, 2, 5), Asian languages and Indonesian one, others two.

The files translations/linux-kernel-explorer_*.ts remain the reference. They can also be
edited with Qt Linguist.
"""

import argparse
import json
import pathlib
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
LANGUAGES = ["fr", "de", "nl", "es", "it", "pt", "id", "zh_TW", "ja", "ru", "ko"]
# English is the source: its file only contains the plural forms ("1 disk", "2 disks").
PLURALS_ONLY = "en"
FORMS = {"id": 1, "zh_TW": 1, "ja": 1, "ko": 1, "ru": 3}


def path(language):
    return ROOT / "translations" / f"linux-kernel-explorer_{language}.ts"


def lupdate():
    for name in ("lupdate6", "lupdate-qt6", "/usr/lib/qt6/bin/lupdate", "/usr/lib64/qt6/bin/lupdate", "lupdate"):
        if found := shutil.which(name):
            return found
    sys.exit("lupdate (Qt 6 Linguist tools) is not installed.")


def update():
    files = [str(path(language)) for language in LANGUAGES]
    subprocess.run([lupdate(), "-silent", "-no-obsolete", "-locations", "none", str(ROOT / "src"), "-ts", *files],
                   check=True)
    subprocess.run([lupdate(), "-silent", "-no-obsolete", "-pluralonly", "-locations", "none", str(ROOT / "src"), "-ts",
                    str(path(PLURALS_ONLY))], check=True)


def messages(tree):
    return [message for context in tree.getroot().iter("context") for message in context.iter("message")]


def sources(tree):
    """Distinct texts, in the order of the file."""
    return list(dict.fromkeys(message.findtext("source") for message in messages(tree)))


def problems(language, source, text):
    """Differences that would break the interface."""
    if "%n" in source or isinstance(text, list):
        if not isinstance(text, list) or len(text) != FORMS.get(language, 2):
            return f"{FORMS.get(language, 2)} plural forms are needed"
        return "" if all(form and "%n" in form for form in text) else "%n is missing"
    if not text or not text.strip():
        return "empty"
    if sorted(re.findall(r"%\d", source)) != sorted(re.findall(r"%\d", text)):
        return "the arguments differ"
    if source[0] == " " and text[0] != " ":
        return "the initial space is missing"
    if source.endswith("…") != text.endswith("…"):
        return "the final ellipsis differs"
    if source.count("\n") != text.count("\n"):
        return "the line breaks differ"
    return ""


def import_file(language, file):
    tree = ET.parse(path(language))
    texts = sources(tree)
    translations = json.loads(pathlib.Path(file).read_text(encoding="utf-8"))
    if isinstance(translations, dict):  # A few texts only: {"source": "translation"}.
        known = {source: text for source, text in translations.items() if source in texts}
    elif len(translations) == len(texts):
        known = dict(zip(texts, translations))
    else:
        sys.exit(f"{language}: {len(translations)} translations for {len(texts)} texts")
    count = 0
    for source, text in known.items():
        if problem := problems(language, source, text):
            print(f"{language} #{texts.index(source)}: {problem}\n  {source}\n  {text}")
            count += 1
    if count:
        sys.exit(1)
    for message in messages(tree):
        if message.findtext("source") not in known:
            continue
        item = message.find("translation")
        text = known[message.findtext("source")]
        item.attrib.pop("type", None)
        if isinstance(text, list):
            item.clear()
            for form in text:
                ET.SubElement(item, "numerusform").text = form
        else:
            item.text = text
    ET.indent(tree, "    ")
    with open(path(language), "w", encoding="utf-8") as output:
        output.write('<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE TS>\n')
        output.write(ET.tostring(tree.getroot(), encoding="unicode") + "\n")


def check():
    count = 0
    for language in [PLURALS_ONLY, *LANGUAGES]:
        for message in messages(ET.parse(path(language))):
            item, source = message.find("translation"), message.findtext("source")
            text = [form.text for form in item.iter("numerusform")] or item.text
            problem = "unfinished" if item.get("type") else problems(language, source, text)
            if problem:
                count += 1
                print(f"{language}: {problem}: {source}")
    print(f"{len(LANGUAGES)} languages, {count} problems")
    return 1 if count else 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    parser.add_argument("action", choices=["update", "export", "import", "check"])
    parser.add_argument("language", nargs="?", choices=[PLURALS_ONLY, *LANGUAGES])
    parser.add_argument("file", nargs="?")
    options = parser.parse_args()
    if options.action == "update":
        update()
    elif options.action == "check":
        return check()
    elif not options.file:
        parser.error("a language and a file are required")
    elif options.action == "export":
        pathlib.Path(options.file).write_text(
            json.dumps(sources(ET.parse(path(options.language))), ensure_ascii=False, indent=0), encoding="utf-8")
    else:
        import_file(options.language, options.file)
    return 0


if __name__ == "__main__":
    sys.exit(main())
