"""Build the README graphics: python3 scripts/graphics.py"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "assets"
SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"
MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"
THEMES = {
    "light": dict(bg="#f6f8fa", line="#d1d9e0", fg="#1f2328", dim="#59636e", accent="#0969da", old="#afb8c1"),
    "dark": dict(bg="#151b23", line="#3d444d", fg="#f0f6fc", dim="#9198a1", accent="#4493f8", old="#656c76"),
}
# First merge into each project, oldest first.
MERGES = [("EF Core", "Dec 2025"), ("TypeScript Go", "Apr 2026"), ("RefactoringMiner", "Apr 2026"),
          ("SREGym", "Jun 2026"), ("Dafny", "Nov 2026")]
BENCH = [
    ("1080p frame render, median", "ms", [("Vulkan via MoltenVK", 5.955), ("My Metal renderer", 0.696)]),
    ("One billion rows in C#, wall time", "s", [("mmap input", 16.227), ("pread input", 4.297)]),
]


def text(x, y, s, size, fill, weight=400, font=SANS, anchor="start"):
    return (f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}">{s}</text>')


def svg(h, title, body, c):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 {h}" role="img"><title>{title}</title>'
            f'<rect x=".5" y=".5" width="879" height="{h - 1}" rx="12" fill="{c["bg"]}" stroke="{c["line"]}"/>'
            + "".join(body) + "</svg>\n")


def hero(c):
    b = [text(40, 72, "Tanzim Hossain Romel", 42, c["fg"], 700),
         text(40, 110, "I build developer tools and make native code faster.", 21, c["dim"])]
    y, top = 236, 190
    b.append(f'<path d="M40 {y}H840" stroke="{c["old"]}" stroke-width="3" stroke-linecap="round"/>')
    for i, (name, date) in enumerate(MERGES):
        x = 160 + i * 160
        b.append(f'<path d="M{x - 104} {y}C{x - 84} {y} {x - 88} {top} {x - 64} {top}H{x - 40}'
                 f'C{x - 16} {top} {x - 20} {y} {x} {y}" fill="none" stroke="{c["accent"]}" stroke-width="3"/>')
        b.append(f'<circle cx="{x - 52}" cy="{top}" r="6" fill="{c["bg"]}" stroke="{c["accent"]}" stroke-width="3"/>')
        b.append(f'<circle cx="{x}" cy="{y}" r="7" fill="{c["accent"]}"/>')
        b.append(text(x - 52, top - 18, name, 16, c["fg"], 600, anchor="middle"))
        b.append(text(x, y + 30, date, 14, c["dim"], font=MONO, anchor="middle"))
    return svg(290, "Tanzim Hossain Romel. Commit graph of first merges into open source projects.", b, c)


def bench(c):
    b, y, left, full = [], 42, 230, 500
    for title, unit, rows in BENCH:
        b.append(text(40, y, title, 18, c["fg"], 600))
        slowest = max(v for _, v in rows)
        assert rows[-1][1] < slowest, "the last row must be the improvement"
        for i, (label, v) in enumerate(rows):
            top, w, mine = y + 18 + i * 34, full * v / slowest, i == len(rows) - 1
            b.append(text(40, top + 17, label, 16, c["fg"] if mine else c["dim"]))
            b.append(f'<rect x="{left}" y="{top}" width="{w:.1f}" height="22" rx="4" fill="{c["accent" if mine else "old"]}"/>')
            b.append(text(round(left + w + 12), top + 17, f"{v:.3f} {unit}" if unit == "ms" else f"{v:.1f} {unit}",
                          16, c["fg"] if mine else c["dim"], 600 if mine else 400, MONO))
        y += 124
    return svg(274, "Benchmarks before and after my changes", b, c)


for theme, colors in THEMES.items():
    for name, draw in (("hero", hero), ("bench", bench)):
        (OUT / f"{name}-{theme}.svg").write_text(draw(colors))
