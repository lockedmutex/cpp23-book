#let body-size = 10pt
#let accent = rgb("#1e3a5f")
#let subtle = rgb("#64748b")
#let border-color = rgb("#e2e8f0")
#let code-bg = rgb("#f6f8fa")
#let quote-bg = rgb("#f1f5f9")

#set document(title: "MDBOOK_TYPST_PDF_TITLE")

#set text(
  size: body-size,
  lang: "MDBOOK_TYPST_PDF_LANGUAGE",
  fill: rgb("#1e293b"),
  font: (
    "Inter",
    "Noto Sans",
    "Noto Color Emoji",
  ),
)

#set par(
  leading: 0.7em,
  spacing: 1.05em,
  justify: false,
)

#set page(
  paper: "a4",
  margin: (top: 24mm, bottom: 24mm, left: 22mm, right: 22mm),
  header: context {
    if counter(page).get().first() > 1 {
      set text(size: 8.5pt, fill: subtle)
      grid(
        columns: (1fr, auto),
        align(left)[MDBOOK_TYPST_PDF_TITLE],
        align(right)[ISO C++23],
      )
      v(-6pt)
      line(length: 100%, stroke: 0.5pt + border-color)
    }
  },
  footer: context {
    if counter(page).get().first() > 1 {
      set text(size: 8.5pt, fill: subtle)
      align(center)[
        #counter(page).display("1 / 1", both: true)
      ]
    }
  },
)

#show heading: it => {
  set text(fill: rgb("#0f172a"), weight: "bold")
  set block(above: 1.6em, below: 0.75em, sticky: true)
  it
}

#show heading.where(depth: 1): it => {
  set text(size: 19pt, fill: accent, weight: "bold")
  set block(above: 1.2em, below: 0.9em, sticky: true)
  it
  v(-4pt)
  line(length: 100%, stroke: 1.2pt + accent)
  v(4pt)
}

#show heading.where(depth: 2): it => {
  set text(size: 13.5pt, fill: rgb("#0f172a"), weight: "semibold")
  set block(above: 1.5em, below: 0.6em, sticky: true)
  it
}

#show heading.where(depth: 3): it => {
  set text(size: 11pt, fill: rgb("#334155"), weight: "semibold")
  set block(above: 1.2em, below: 0.5em, sticky: true)
  it
}

#show link: set text(fill: rgb("#1d4ed8"))

#show raw: set text(
  font: ("JetBrains Mono", "DejaVu Sans Mono"),
)

#show raw.where(block: false): it => box(
  fill: code-bg,
  outset: (x: 2.5pt, y: 1.5pt),
  radius: 2.5pt,
  text(size: 0.88em, fill: rgb("#0f172a"), it),
)

#show raw.where(block: true): it => block(
  width: 100%,
  fill: code-bg,
  stroke: 0.6pt + border-color,
  inset: (x: 10pt, y: 9pt),
  radius: 4pt,
  breakable: true,
  above: 1em,
  below: 1em,
  {
    set par(leading: 0.58em)
    set text(size: 8.2pt)
    it
  },
)

#show quote.where(block: true): block.with(
  width: 100%,
  fill: quote-bg,
  stroke: (left: 3pt + accent),
  inset: (left: 12pt, right: 10pt, top: 8pt, bottom: 8pt),
  radius: (right: 3pt),
  above: 1em,
  below: 1em,
)

#set table(
  inset: (x: 8pt, y: 6pt),
  stroke: (x, y) => (
    bottom: 0.5pt + border-color,
    top: if y == 0 { 1pt + accent } else { none },
  ),
  fill: (x, y) => if y == 0 { rgb("#eef2f6") } else if calc.even(y) { rgb("#fafbfc") } else { white },
)

#show table.cell.where(y: 0): set text(weight: "semibold", fill: rgb("#0f172a"))

#v(1fr)
#align(center)[
  #line(length: 40%, stroke: 2pt + accent)
  #v(18pt)
  #text(size: 28pt, weight: "bold", fill: accent)[MDBOOK_TYPST_PDF_TITLE]
  #v(10pt)
  #text(size: 12.5pt, fill: subtle)[A progressive, practical guide to modern ISO/IEC 14882:2023]
  #v(18pt)
  #line(length: 40%, stroke: 1pt + border-color)
  #v(24pt)
  #text(size: 10pt, fill: subtle)[Built with xmake · Typeset with Inter & JetBrains Mono]
]
#v(2fr)

#pagebreak()
#outline(title: [Table of Contents], depth: 2, indent: 1.2em)
#pagebreak()

/**** MDBOOK_TYPST_PDF_PLACEHOLDER ****/
