#!/usr/bin/env python3
"""Converts a Markdown document of this project to PDF.

    markdown-to-pdf.py docs/architecture.md docs/architecture.pdf

Needs Python 3.9, ReportLab and Graphviz (Debian: python3-reportlab graphviz). The
Mermaid diagrams are drawn without a browser: flowchart, classDiagram and
stateDiagram-v2 by Graphviz, sequenceDiagram by this program. Only the part of Mermaid
used in docs/ is supported, and an unknown line is an error instead of a wrong drawing.
"""

import argparse
import html
import pathlib
import re
import subprocess
import sys
import tempfile

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, CondPageBreak, Flowable, Frame, Image, KeepTogether, ListFlowable, ListItem,
                                NextPageTemplate, PageBreak, PageTemplate, Paragraph, Preformatted, Spacer, Table,
                                TableStyle)
from reportlab.platypus.tableofcontents import TableOfContents

INK, MUTED, ACCENT = colors.HexColor("#17212b"), colors.HexColor("#586675"), colors.HexColor("#0f766e")
LINE, FILL = colors.HexColor("#d3dbe1"), colors.HexColor("#f3f5f7")
WIDTH = A4[0] - 40 * mm
HEIGHT = A4[1] - 44 * mm
FONT_DIRECTORIES = ["/usr/share/fonts/truetype/dejavu", "/usr/share/fonts/dejavu-sans-fonts",
                    "/usr/share/fonts/dejavu-sans-mono-fonts", "/usr/share/fonts/dejavu", "/usr/share/fonts/TTF"]


def register_fonts():
    for name, file in {"Body": "DejaVuSans.ttf", "Bold": "DejaVuSans-Bold.ttf", "Mono": "DejaVuSansMono.ttf"}.items():
        for directory in FONT_DIRECTORIES:
            path = pathlib.Path(directory, file)
            if path.exists():
                pdfmetrics.registerFont(TTFont(name, str(path)))
                break
        else:
            sys.exit(f"The font {file} is missing. Install the DejaVu fonts.")
    pdfmetrics.registerFontFamily("Body", normal="Body", bold="Bold", italic="Body", boldItalic="Bold")


def styles():
    body = ParagraphStyle("body", fontName="Body", fontSize=9, leading=13.2, textColor=INK, spaceAfter=6)
    make = lambda name, **values: ParagraphStyle(name, parent=body, **values)
    return {
        "body": body, "item": make("item", spaceAfter=2),
        "h1": make("h1", fontName="Bold", fontSize=17, leading=22, spaceBefore=4, spaceAfter=10, keepWithNext=1),
        "h2": make("h2", fontName="Bold", fontSize=12.5, leading=17, spaceBefore=12, spaceAfter=6, keepWithNext=1),
        "h3": make("h3", fontName="Bold", fontSize=10, leading=14, spaceBefore=8, spaceAfter=4, keepWithNext=1),
        "code": make("code", fontName="Mono", fontSize=7.4, leading=10, spaceAfter=0),
        "cell": make("cell", fontSize=7.8, leading=10.6, spaceAfter=0),
        "head": make("head", fontName="Bold", fontSize=7.8, leading=10.6, spaceAfter=0),
        "quote": make("quote", textColor=MUTED, leftIndent=10, borderPadding=4),
        "title": make("title", fontName="Bold", fontSize=28, leading=34, spaceAfter=10),
        "caption": make("caption", fontSize=7.8, textColor=MUTED, alignment=TA_CENTER, spaceBefore=3, spaceAfter=10),
    }


def inline(text):
    """Bold, code and links of Markdown as the markup of ReportLab."""
    codes = []

    def keep(match):
        codes.append(match[1])
        return f"\0{len(codes) - 1}\0"

    text = html.escape(re.sub(r"`([^`]+)`", keep, text), quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2" color="#0f766e">\1</a>', text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)  # A link to another file has no target here.
    return re.sub("\0(\\d+)\0", lambda m: f'<font name="Mono" size="7.6">{html.escape(codes[int(m[1])], quote=False)}</font>', text)


# ---- Diagrams ------------------------------------------------------------------------

def quoted(text):
    return '"' + text.replace("\\", "\\\\").replace('"', '\\"').replace("<br/>", "\\n") + '"'


DOT_STYLE = """graph [fontname="DejaVu Sans", fontsize=11, nodesep=0.35, ranksep=0.5, bgcolor="white", rankdir=%s];
node [fontname="DejaVu Sans", fontsize=11, shape=box, style="rounded,filled", fillcolor="#f3f5f7", color="#586675", margin="0.14,0.08"];
edge [fontname="DejaVu Sans", fontsize=9.5, color="#586675", fontcolor="#17212b", arrowsize=0.8];
"""


def flowchart(lines):
    direction = lines[0].split()[1] if len(lines[0].split()) > 1 else "TB"
    output, group = [DOT_STYLE % {"TD": "TB"}.get(direction, direction)], 0
    node = r"(\w+)(?:\[\((.+?)\)\]|\[(.+?)\]|\{(.+?)\}|\(\[(.+?)\]\))?"
    edge = re.compile(rf"^{node}\s*(-->|-\.->|---|==>)(?:\|(.+?)\|)?\s*{node}$")

    def declare(name, database, box, choice, end):
        if label := database or box or choice or end:
            shape = "cylinder" if database else "diamond" if choice else "box"
            output.append(f"{name} [label={quoted(label.strip(chr(34)))}, shape={shape}];")
        return name

    for line in lines[1:]:
        if match := re.match(r'^subgraph (\w+)\s*\["?(.+?)"?\]$', line):
            group += 1
            output.append(f'subgraph cluster_{group} {{ label={quoted(match[2])}; style="rounded"; color="#0f766e"; margin=12;')
        elif line == "end":
            output.append("}")
        elif line.startswith("direction "):
            continue
        elif match := edge.match(line):
            g = match.groups()
            first, second = declare(*g[0:5]), declare(*g[7:12])
            style = {"-.->": ", style=dashed", "---": ", dir=none", "==>": ", penwidth=2"}.get(g[5], "")
            output.append(f"{first} -> {second} [label={quoted(g[6] or '')}{style}];")
        elif match := re.fullmatch(node, line):
            declare(*match.groups())
        else:
            raise ValueError(f"flowchart: {line}")
    return "digraph {\n" + "\n".join(output) + "\n}"


def class_diagram(lines):
    output, classes, relations, current = [DOT_STYLE % "TB"], {}, [], None
    kinds = {"<|--": "dir=back, arrowtail=empty", "<|..": "dir=back, arrowtail=empty, style=dashed",
             "*--": "dir=back, arrowtail=diamond", "o--": "dir=back, arrowtail=odiamond", "-->": "arrowhead=vee",
             "..>": "arrowhead=vee, style=dashed"}
    for line in lines[1:]:
        if current is not None:
            if line == "}":
                current = None
            else:
                classes[current].append(line)
        elif match := re.match(r"^class (\w+)\s*(\{)?$", line):
            classes.setdefault(match[1], [])
            current = match[1] if match[2] else None
        elif line.startswith("direction "):
            output[0] = DOT_STYLE % line.split()[1]
        elif match := re.match(r"^(\w+)\s+(<\|--|<\|\.\.|\*--|o--|-->|\.\.>)\s+(\w+)(?:\s*:\s*(.+))?$", line):
            classes.setdefault(match[1], [])
            classes.setdefault(match[3], [])
            relations.append(f"{match[1]} -> {match[3]} [{kinds[match[2]]}, label={quoted(' ' + (match[4] or ''))}];")
        else:
            raise ValueError(f"classDiagram: {line}")
    for name, members in classes.items():
        stereotype = [m for m in members if m.startswith("<<")]
        rows = [f"<TR><TD><B>{name}</B></TD></TR>"]
        if stereotype:
            rows.insert(0, f'<TR><TD><FONT POINT-SIZE="9">«{stereotype[0][2:-2]}»</FONT></TD></TR>')
        fields = [html.escape(m.replace("~", " ")) for m in members if not m.startswith("<<")]
        if fields:
            rows.append("<HR/>")
            rows += [f'<TR><TD ALIGN="LEFT"><FONT POINT-SIZE="9.5">{m}</FONT></TD></TR>' for m in fields]
        output.append(f'{name} [style="filled", label=<<TABLE BORDER="0" CELLBORDER="0" CELLSPACING="0" CELLPADDING="2">{"".join(rows)}</TABLE>>];')
    return "digraph {\n" + "\n".join(output + relations) + "\n}"


def state_diagram(lines):
    output = [DOT_STYLE % "LR"]
    for line in lines[1:]:
        match = re.match(r"^(\[\*\]|\w+)\s*-->\s*(\[\*\]|\w+)(?:\s*:\s*(.+))?$", line)
        if not match:
            raise ValueError(f"stateDiagram: {line}")
        first, second = ("start" if match[1] == "[*]" else match[1]), ("stop" if match[2] == "[*]" else match[2])
        for name in {first, second} & {"start", "stop"}:
            shape = "circle" if name == "start" else "doublecircle"
            output.append(f'{name} [label="", shape={shape}, width=0.16, style=filled, fillcolor="#17212b"];')
        output.append(f"{first} -> {second} [label={quoted(' ' + (match[3] or ''))}];")
    return "digraph {\n" + "\n".join(output) + "\n}"


class Sequence(Flowable):
    """UML sequence diagram: participants, messages, notes and alt/opt/loop blocks."""

    STEP, FONT = 21, 7.2

    def __init__(self, lines):
        super().__init__()
        self.names, self.labels, self.events = [], {}, []
        for line in lines[1:]:
            if match := re.match(r"^(?:participant|actor) (\w+)(?: as (.+))?$", line):
                self.add(match[1], match[2])
            elif match := re.match(r"^(\w+)\s*(-->>|->>|-\)|--\))\s*(\w+)\s*:\s*(.+)$", line):
                self.add(match[1]), self.add(match[3])
                self.events.append(("message", match[1], match[3], match[4], match[2].startswith("--")))
            elif match := re.match(r"^Note (?:over|right of|left of) (\w+)(?:,\s*(\w+))?\s*:\s*(.+)$", line):
                self.events.append(("note", match[1], match[2] or match[1], match[3], False))
            elif match := re.match(r"^(alt|opt|loop|par|else|and)\b\s*(.*)$", line):
                self.events.append((match[1], None, None, match[2], False))
            elif line == "end":
                self.events.append(("end", None, None, "", False))
            elif line != "autonumber":
                raise ValueError(f"sequenceDiagram: {line}")
        self.column = WIDTH / len(self.names)
        self.width = WIDTH
        self.rows = [self.lines_of(event) for event in self.events]
        self.height = 34 + sum(self.space(event, rows) for event, rows in zip(self.events, self.rows)) + 10

    def add(self, name, label=None):
        if name not in self.names:
            self.names.append(name)
            self.labels[name] = label or name

    def x(self, name):
        return (self.names.index(name) + 0.5) * self.column

    def lines_of(self, event):
        kind, first, second, text, _ = event
        if kind == "message":
            room = max(1, abs(self.names.index(first) - self.names.index(second))) * self.column - 12
        elif kind == "note":
            room = (abs(self.names.index(first) - self.names.index(second)) + 1) * self.column - 16
        else:
            room = WIDTH - 60
        rows, row = [], ""
        for word in text.split():
            if row and pdfmetrics.stringWidth(f"{row} {word}", "Body", self.FONT) > room:
                rows.append(row)
                row = word
            else:
                row = f"{row} {word}".strip()
        return rows + [row]

    def space(self, event, rows):
        extra = 9 * (len(rows) - 1)
        if event[0] == "end":
            return 8
        if event[0] == "message" and event[1] == event[2]:
            return self.STEP + extra + 8
        return self.STEP + extra + (5 if event[0] == "note" else 0)

    def wrap(self, *_):
        return self.width, self.height

    def draw(self):
        c, y = self.canv, self.height - 24
        c.setLineWidth(0.6)
        for name in self.names:
            c.setStrokeColor(LINE)
            c.setDash(3, 2)
            c.line(self.x(name), y, self.x(name), 0)
            c.setDash()
            c.setStrokeColor(MUTED)
            c.setFillColor(FILL)
            box = self.column - 8
            c.roundRect(self.x(name) - box / 2, y, box, 22, 3, fill=1)
            size = 7.4
            while pdfmetrics.stringWidth(self.labels[name], "Bold", size) > box - 6:
                size -= 0.2
            c.setFillColor(INK)
            c.setFont("Bold", size)
            c.drawCentredString(self.x(name), y + 8, self.labels[name])
        blocks = []
        for event, rows in zip(self.events, self.rows):
            kind, first, second, _, dashed = event
            top = y
            y -= self.space(event, rows)
            c.setFont("Body", self.FONT)
            if kind == "message":
                self.message(first, second, rows, top, y, dashed)
            elif kind == "note":
                left, right = sorted((self.x(first), self.x(second)))
                left, right = left - self.column / 2 + 5, right + self.column / 2 - 5
                c.setFillColor(colors.HexColor("#fdf6e3"))
                c.setStrokeColor(LINE)
                c.rect(left, y + 2, right - left, top - y - 6, fill=1)
                c.setFillColor(INK)
                for i, row in enumerate(rows):
                    c.drawCentredString((left + right) / 2, top - 13 - 9 * i, row)
            elif kind == "end":
                start, depth = blocks.pop()
                c.setStrokeColor(ACCENT)
                c.rect(4 + 5 * depth, y + 3, WIDTH - 8 - 10 * depth, start - y - 5, fill=0)
            else:
                if kind in ("else", "and"):
                    c.setStrokeColor(ACCENT)
                    c.setDash(2, 2)
                    c.line(4 + 5 * blocks[-1][1], top - 2, WIDTH - 4 - 5 * blocks[-1][1], top - 2)
                    c.setDash()
                else:
                    blocks.append((top - 1, len(blocks)))
                c.setFillColor(ACCENT)
                c.setFont("Bold", self.FONT)
                c.drawString(10 + 5 * len(blocks), top - 12, kind)
                c.setFont("Body", self.FONT)
                c.drawString(34 + 5 * len(blocks), top - 12, "[" + " ".join(rows) + "]" if rows != [""] else "")

    def message(self, first, second, rows, top, y, dashed):
        c, a, b = self.canv, self.x(first), self.x(second)
        c.setStrokeColor(INK)
        c.setFillColor(INK)
        if first == second:
            for i, row in enumerate(rows):
                c.drawString(a + 6, top - 10 - 9 * i, row) if a < WIDTH * 0.8 else c.drawRightString(a - 6, top - 10 - 9 * i, row)
            c.lines([(a, y + 10, a + 16, y + 10), (a + 16, y + 10, a + 16, y + 3), (a + 16, y + 3, a, y + 3)])
            self.arrow(a, y + 3, -1)
            return
        for i, row in enumerate(rows):
            c.drawCentredString((a + b) / 2, top - 11 - 9 * i, row)
        if dashed:
            c.setDash(3, 2)
        c.line(a, y + 5, b, y + 5)
        c.setDash()
        self.arrow(b, y + 5, 1 if b > a else -1)

    def arrow(self, x, y, direction):
        path = self.canv.beginPath()
        path.moveTo(x, y)
        path.lineTo(x - 5 * direction, y + 2.4)
        path.lineTo(x - 5 * direction, y - 2.4)
        path.close()
        self.canv.drawPath(path, fill=1, stroke=0)


def diagram(source, work, number):
    lines = [line.strip() for line in source if line.strip() and not line.strip().startswith("%%")]
    kind = lines[0].split()[0]
    if kind == "sequenceDiagram":
        return Sequence(lines)
    dot = {"flowchart": flowchart, "classDiagram": class_diagram, "stateDiagram-v2": state_diagram}[kind](lines)
    file = work / f"diagram-{number}.png"
    subprocess.run(["dot", "-Tpng", "-Gdpi=200", "-o", file], input=dot.encode(), check=True)
    return picture(file, 200)


def picture(file, dpi, limit=HEIGHT * 0.86):
    image = Image(str(file))
    scale = min(72 / dpi * 0.85, WIDTH / image.imageWidth, limit / image.imageHeight)
    image.drawWidth, image.drawHeight = image.imageWidth * scale, image.imageHeight * scale
    return image


# ---- Document ------------------------------------------------------------------------

class Document(BaseDocTemplate):
    def __init__(self, file, title):
        super().__init__(str(file), pagesize=A4, title=title, author="Linux Kernel Explorer", leftMargin=20 * mm,
                         rightMargin=20 * mm, topMargin=22 * mm, bottomMargin=22 * mm, invariant=1)
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="body", leftPadding=0, rightPadding=0)
        self.title_text = title
        self.addPageTemplates([PageTemplate("cover", [frame]), PageTemplate("page", [frame], onPage=self.decorate)])

    def decorate(self, canvas, _):
        canvas.setFont("Body", 7.5)
        canvas.setFillColor(MUTED)
        canvas.drawString(20 * mm, A4[1] - 14 * mm, self.title_text)
        canvas.drawRightString(A4[0] - 20 * mm, 12 * mm, str(canvas.getPageNumber()))
        canvas.setStrokeColor(LINE)
        canvas.line(20 * mm, A4[1] - 16 * mm, A4[0] - 20 * mm, A4[1] - 16 * mm)

    def afterFlowable(self, flowable):
        if isinstance(flowable, Paragraph) and flowable.style.name in ("h1", "h2"):
            level, key = int(flowable.style.name[1]) - 1, f"heading-{self.seq.nextf('heading')}"
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(flowable.getPlainText(), key, level, closed=level == 0)
            self.notify("TOCEntry", (level, html.escape(flowable.getPlainText()), self.page, key))


def split_row(line):
    return [cell.strip().replace("\\|", "|") for cell in re.split(r"(?<!\\)\|", line.strip().strip("|"))]


def table(rows, style):
    header, body = rows[0], rows[2:]
    weights = [min(60, max(len(re.sub(r"[`*]", "", row[i])) for row in [header] + body)) + 4 for i in range(len(header))]
    # The longest word of a column must fit on one line.
    words = [max(pdfmetrics.stringWidth(w, "Mono", 7.6) for row in [header] + body for w in re.split(r"[ ]", re.sub(r"[`*]", "", row[i]) or " ")) + 11
             for i in range(len(header))]
    widths = [WIDTH * w / sum(weights) for w in weights]
    short = [i for i in range(len(widths)) if widths[i] < words[i]]
    missing = sum(words[i] - widths[i] for i in short)
    spare = sum(max(0, widths[i] - words[i]) for i in range(len(widths)))
    if short and spare > missing:
        widths = [words[i] if i in short else widths[i] - missing * max(0, widths[i] - words[i]) / spare for i in range(len(widths))]
    data = [[Paragraph(inline(cell), style["head"]) for cell in header]]
    data += [[Paragraph(inline(cell), style["cell"]) for cell in row] for row in body]
    return Table(data, widths, repeatRows=1, spaceAfter=9, spaceBefore=3, style=TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), FILL), ("LINEBELOW", (0, 0), (-1, -1), 0.4, LINE), ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5), ("RIGHTPADDING", (0, 0), (-1, -1), 5), ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4)]))


def convert(source, work):
    """Returns the title and the elements of the document."""
    style, story, title = styles(), [], source.stem
    lines = source.read_text(encoding="utf-8").split("\n")
    i, first_section, number = 0, True, 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
        elif match := re.match(r"^```(\w*)", line):
            block, i = [], i + 1
            while not lines[i].startswith("```"):
                block.append(lines[i])
                i += 1
            i += 1
            if match[1] == "mermaid":
                number += 1
                drawing = diagram(block, work, number)
                caption = None
                if i + 1 < len(lines) and (found := re.match(r"^\*(Figure.+)\*$", lines[i] or lines[i + 1])):
                    caption, i = found[1], i + (1 if lines[i] else 2)
                parts = [Spacer(1, 4), drawing] + ([Paragraph(inline(caption), style["caption"])] if caption else [Spacer(1, 8)])
                while story and isinstance(story[-1], Paragraph) and story[-1].style.name.startswith("h"):
                    parts.insert(0, story.pop())  # A title stays with its diagram.
                story.append(KeepTogether(parts))
            else:
                box = Table([[Preformatted("\n".join(block), style["code"], maxLineLength=104)]], [WIDTH], spaceAfter=8,
                            style=TableStyle([("BACKGROUND", (0, 0), (-1, -1), FILL), ("LEFTPADDING", (0, 0), (-1, -1), 8)]))
                story.append(box)
        elif match := re.match(r"^(#+) (.+)$", line):
            level, text, i = len(match[1]), match[2], i + 1
            if level == 1:
                title = text
                story += [Spacer(1, 60 * mm), Paragraph(inline(text), style["title"])]
                continue
            if first_section:
                contents = TableOfContents()
                contents.levelStyles = [ParagraphStyle("t1", parent=style["body"], fontName="Bold", spaceBefore=4, spaceAfter=0),
                                        ParagraphStyle("t2", parent=style["body"], leftIndent=12, spaceAfter=0, fontSize=8.4, leading=12)]
                story += [NextPageTemplate("page"), PageBreak(), Paragraph("Contents", ParagraphStyle("contents", parent=style["h1"])), contents]
                first_section = False
            if level == 2:
                story.append(CondPageBreak(HEIGHT * 0.45))
            story.append(Paragraph(inline(text), style[f"h{min(level - 1, 3)}"]))
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(split_row(lines[i]))
                i += 1
            story.append(table(rows, style))
        elif match := re.match(r"^!\[(.*?)\]\((.+?)\)$", line):
            story.append(KeepTogether([picture(source.parent / match[2], 150, HEIGHT * 0.5), Paragraph(inline(match[1]), style["caption"])]))
            i += 1
        elif re.match(r"^(- |\d+\. )", line):
            items, ordered = [], line[0].isdigit()
            while i < len(lines) and re.match(r"^(- |\d+\. |  )", lines[i]):
                if lines[i].startswith("  "):
                    items[-1] += " " + lines[i].strip()
                else:
                    items.append(re.sub(r"^(- |\d+\. )", "", lines[i]))
                i += 1
            story.append(ListFlowable([ListItem(Paragraph(inline(item), style["item"])) for item in items], leftIndent=14,
                                      bulletType="1" if ordered else "bullet", bulletFontName="Body", bulletFontSize=8 if ordered else 6,
                                      bulletOffsetY=0 if ordered else -2, spaceAfter=6))
        else:
            text = []
            while i < len(lines) and lines[i].strip() and not re.match(r"^(#|```|\||- |\d+\. |!\[)", lines[i]):
                text.append(lines[i])
                i += 1
            quote = text[0].startswith("> ")
            story.append(Paragraph(inline(" ".join(t.removeprefix("> ") for t in text)), style["quote" if quote else "body"]))
    return title, story


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    parser.add_argument("source", type=pathlib.Path)
    parser.add_argument("output", type=pathlib.Path)
    options = parser.parse_args()
    register_fonts()
    with tempfile.TemporaryDirectory() as work:
        title, story = convert(options.source, pathlib.Path(work))
        Document(options.output, title).multiBuild(story)
    print(options.output)


if __name__ == "__main__":
    main()
