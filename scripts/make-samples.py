# Gera public/samples/<slug>.pdf: a amostra-modelo de 6 páginas de cada guia do catálogo.
# PDF mínimo em Helvetica, sem dependências. FICTÍCIO: trocar pelas páginas reais antes de publicar (09).
# Rodar da raiz do projeto: python scripts/make-samples.py
import json
import os
import textwrap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
catalog = json.load(open(os.path.join(ROOT, "src", "content", "catalog.json"), encoding="utf-8"))
areas = {a["slug"]: a["name"] for a in catalog["areas"]}
out_dir = os.path.join(ROOT, "public", "samples")
os.makedirs(out_dir, exist_ok=True)

# Página "Try this" de Spot the Scam, igual à amostra da home (06).
TRY_THIS = {
    "spot-the-scam": [
        "Before you reply to any message that asks for money or a code, ask yourself three things:",
        "",
        "Who is really asking?",
        "Why the hurry?",
        "How would I check this without their link?",
        "",
        "If you cannot answer all three, do nothing yet. Waiting an hour never hurt a real bank.",
    ]
}


def esc(s):
    s = s.replace("–", "-").replace("—", "-").replace("’", "'").replace("·", "-").replace("→", "->")
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def page_stream(lines):
    y = 760
    ops = ["BT"]
    for size, text, font in lines:
        if text:
            ops.append(f"/{font} {size} Tf 1 0 0 1 64 {y:.0f} Tm ({esc(text)}) Tj")
        y -= max(size, 10) * 1.55
    ops.append("ET")
    return "\n".join(ops).encode("latin-1", "replace")


def pdf_bytes(pages):
    n = len(pages)
    # 1 catalog, 2 pages, 3..(2+n) page objs, (3+n)..(2+2n) streams, fonts at the end
    font1 = 3 + 2 * n
    font2 = font1 + 1
    objs = [b"<< /Type /Catalog /Pages 2 0 R >>"]
    kids = " ".join(f"{3 + i} 0 R" for i in range(n))
    objs.append(f"<< /Type /Pages /Kids [{kids}] /Count {n} >>".encode())
    for i in range(n):
        objs.append(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 432 792] /Contents {3 + n + i} 0 R "
            f"/Resources << /Font << /F1 {font1} 0 R /F2 {font2} 0 R >> >> >>".encode()
        )
    for lines in pages:
        stream = page_stream(lines)
        objs.append(b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream")
    objs.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    objs.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")
    pdf = b"%PDF-1.4\n"
    offsets = []
    for i, o in enumerate(objs, 1):
        offsets.append(len(pdf))
        pdf += b"%d 0 obj\n" % i + o + b"\nendobj\n"
    xref = len(pdf)
    pdf += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1)
    for off in offsets:
        pdf += b"%010d 00000 n \n" % off
    pdf += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, xref)
    return pdf


def wrap(text, size=12, width=52):
    return [(size, chunk, "F1") for chunk in textwrap.wrap(text, width)]


def footer(n, slug_title):
    return [(0, "", "F1"), (0, "", "F1"), (9, f"{slug_title}  -  sample page {n} of 6", "F1")]


for t in catalog["titles"]:
    bay = f"BAY {t['bay']:02d}"
    area = areas[t["area"]].upper()
    sample = t["sample"]
    pages = []

    pages.append(
        [(10, f"BOOKBYTEBAY  -  {bay}  -  {area}", "F1"), (0, "", "F1"), (24, t["title"], "F2"), (0, "", "F1")]
        + wrap(t["summary"], 13)
        + [(0, "", "F1"), (12, f"{catalog['pages']} pages. One topic.", "F2"), (0, "", "F1"), (10, "FREE SAMPLE", "F1")]
        + footer(1, t["title"])
    )

    contents = [(10, "CONTENTS", "F1"), (0, "", "F1")]
    for i, (title, page) in enumerate(t["chapters"], 1):
        contents.append((13, f"{i}.  {title}  ...  p. {page}", "F1"))
    contents += [(13, f"Checklist  ...  p. {catalog['checklistPage']}", "F2")]
    pages.append(contents + footer(2, t["title"]))

    opener = [(10, f"CHAPTER {sample['chapter']}", "F1"), (0, "", "F1"), (20, sample["heading"], "F2"), (0, "", "F1")]
    for p in sample["body"]:
        opener += wrap(p) + [(0, "", "F1")]
    pages.append(opener + footer(3, t["title"]))

    if t["slug"] in TRY_THIS:
        tri = [(10, "TRY THIS", "F1"), (0, "", "F1")]
        for line in TRY_THIS[t["slug"]]:
            tri += wrap(line) if line else [(0, "", "F1")]
    else:
        tri = [(10, "TRY THIS", "F1"), (0, "", "F1")] + wrap(
            "Read the chapter once without touching your device. Then read it again with the device in your hand "
            "and do each step as you go. Tick the box in the margin when a step works."
        )
    pages.append(tri + footer(4, t["title"]))

    check = [(10, "CHECKLIST PREVIEW", "F1"), (0, "", "F1"), (16, "Before you close the book", "F2"), (0, "", "F1")]
    for title, _ in t["chapters"]:
        check.append((12, f"[  ]  {title}", "F1"))
    pages.append(check + footer(5, t["title"]))

    pages.append(
        [(10, "END OF SAMPLE", "F1"), (0, "", "F1"), (18, "That was six of 48 pages.", "F2"), (0, "", "F1")]
        + wrap(f"The full guide has all six chapters and the one-page checklist. US$9, or any five guides for US$29.")
        + [(0, "", "F1"), (11, "Sample pages (placeholder). The final text replaces these pages before launch.", "F1")]
        + [(11, "bookbytebay.com", "F1")]
        + footer(6, t["title"])
    )

    with open(os.path.join(out_dir, f"{t['slug']}.pdf"), "wb") as f:
        f.write(pdf_bytes(pages))

print(len(catalog["titles"]), "samples in", out_dir)
