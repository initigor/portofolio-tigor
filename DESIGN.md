---
name: Portofolio + Blog (Recording Session Sheet)
description: Studio-black personal site where the person is a session and the blog is the tracklist, divided by hairline rules and lit by one record-lamp vermilion.
colors:
  studio-black: "#080808"
  bone-white: "#ededea"
  tape-grey: "#9b9b96"
  record-lamp: "#ff5a3c"
  hairline: "rgba(237, 237, 234, 0.14)"
  hairline-strong: "rgba(237, 237, 234, 0.34)"
  code-well: "#0e0e0e"
  scroll-thumb: "#3a3a38"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 8.2vw, 5.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5.5vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.6vw, 1.7rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
  prose:
    fontFamily: "Hanken Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Hanken Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  full: "50%"
spacing:
  gutter: "clamp(1.25rem, 5vw, 3rem)"
  row-y: "1.35rem"
  row-gap: "1.5rem"
  label-col: "11.5rem"
  container: "68rem"
components:
  nav-link:
    textColor: "{colors.tape-grey}"
    height: "2.75rem"
  nav-link-current:
    textColor: "{colors.bone-white}"
  text-link:
    textColor: "{colors.bone-white}"
    padding: "0.7rem 0"
  text-link-hover:
    textColor: "{colors.record-lamp}"
  track-row:
    textColor: "{colors.bone-white}"
    typography: "{typography.title}"
    padding: "1.35rem 0"
  track-row-hover:
    textColor: "{colors.record-lamp}"
  code-block:
    backgroundColor: "{colors.code-well}"
    textColor: "{colors.bone-white}"
    rounded: "{rounded.md}"
    padding: "1.1rem 1.25rem"
---

# Design System: Portofolio + Blog

## Overview

**Creative North Star: "The Recording Session Sheet"**

The person is a session; the blog is the tracklist. Every surface is a studio-black ground carrying bone-white text, divided into rows by hairline rules the way a track sheet is ruled. The system is deliberately sparse: one accent, two typefaces, no ornament. Rows, numbers and rules do the work that cards, icons and gradients do elsewhere.

Density is low and left-aligned. Large Bricolage Grotesque headings carry the personality; Hanken Grotesk keeps long reading comfortable. Numerals are tabular so track numbers, dates and read-times align like session data. Nothing moves at rest; the only motion is one staggered entrance on the landing page.

Confirmed rejection: the dev-portfolio template (gradient hero, skill cards, glowing neon on black).

**Key Characteristics:**
- Pure near-black ground, bone-white ink, one vermilion lamp.
- Structure by hairline rules, never by boxes or shadows.
- Left-aligned, tight-tracked display type over quiet grey secondary text.
- Tabular numerals for track numbers, dates, durations.
- Placeholder text is marked (dotted underline or italic) so every slot is obviously replaceable.

## Colors

A black-first palette: three neutrals and a single lamp color, with all hierarchy made from ink versus mute grey.

### Primary
- **Record-Lamp Vermilion** (#ff5a3c): the `:focus-visible` outline, text selection background, and hover state on links, sheet rows, track numbers and pager links. Nothing else.

### Neutral
- **Studio Black** (#080808): page ground, scrollbar track, selection text.
- **Bone White** (#ededea): primary text, active nav item, skip-link fill.
- **Tape Grey** (#9b9b96): secondary text, inactive nav, meta, summaries, list markers.
- **Hairline** (rgba 237,237,234 at 14%): row dividers, header and footer rules.
- **Hairline Strong** (rgba 237,237,234 at 34%): top rule of every list or sheet, article head rule, dotted placeholder underline, code-block border.
- **Code Well** (#0e0e0e): code block fill, a half-step above the ground.
- **Scroll Thumb** (#3a3a38): scrollbar thumb only.

### Named Rules
**The One Lamp Rule.** Vermilion appears only in focus, selection and hover. It is never a fill for buttons, headings, or resting text; its rarity is what makes the lamp read as "live".

**The Ink-and-Mute Rule.** Hierarchy in text comes from bone-white versus tape-grey, not from additional hues.

## Typography

**Display Font:** Bricolage Grotesque (with Segoe UI, system-ui, sans-serif), variable 200-800, self-hosted woff2.
**Body Font:** Hanken Grotesk (with Segoe UI, system-ui, sans-serif), variable 100-900, self-hosted woff2.
**Mono:** the platform monospace stack, for code only.

**Character:** A characterful grotesque with tight negative tracking for headings against a neutral, open grotesque for reading. Tabular numerals are on globally.

### Hierarchy
- **Display** (700, clamp 2.6-5.75rem, 1.0, -0.035em): the landing greeting, max 14ch.
- **Headline** (700, clamp 2.4-4.25rem on pages, 2.1-3.4rem on articles, ~1.02, -0.035em): page and article titles.
- **Title** (600, clamp 1.25-1.7rem, 1.2, -0.02em): track titles, row headings, sheet rows (1.15-1.5rem), pager links (1.15rem).
- **Section label** (600, 1.125rem): block headings in the left label column.
- **Body** (400, 1.0625rem, 1.6): default; lede in tape grey at clamp 1.125-1.3rem, max 44ch.
- **Prose** (400, 1.1875rem, 1.75, max 66ch): article body; h2 at 1.55rem.
- **Label** (400, 0.85-0.975rem): dates, track numbers, notes, meta, in tape grey.

### Named Rules
**The Tracklist Numeral Rule.** Track numbers are zero-padded two digits in tabular figures, grey at rest and lamp on hover.

## Layout

A single centered container (max 68rem, side gutter clamp 1.25-3rem). Sections are two-column "blocks": an 11.5rem label column holding the h2 and a fluid content column, separated by 2rem. Lists are rows: education uses 9.5rem / fluid / auto columns, tracks use 3rem / fluid / auto. Vertical rhythm is clamp-based (section padding 2.5-4.5rem, rows 1.35rem). Articles sit in a 46rem column with prose capped at 66ch.

Below 720px blocks and rows collapse to one column, track meta drops under the title in a line, pager stacks, sheet rows stack with left-aligned detail. Touch targets are at least 2.75rem tall for nav and wordmark.

## Elevation & Depth

Flat. There are no shadows anywhere; depth is conveyed only by hairline rules (14% for row dividers, 34% for the top rule that opens a list) and the half-step Code Well fill. State changes are transform and color only.

### Named Rules
**The Rule-Not-Box Rule.** Group and separate with a hairline rule; never with a card, panel, or shadow.

## Shapes

Mostly square and linear. Rules are 1px. Radii are small and functional: 2px on focus outlines, 4px on the skip link, 6px on code blocks and scrollbar thumb. The talent-level marker is the only circle (50%).

## Components

### Text Link ("go")
- **Style:** bone-white, underlined (1px, 0.35em offset), weight 500, vertical padding 0.7rem, a trailing arrow character in text.
- **Hover:** color shifts to Record-Lamp Vermilion (0.2s). Focus: 2px lamp outline, 3px offset.
- This is the only call-to-action form; there is no filled button.

### Navigation
- **Style:** text links at 0.9375rem in tape grey, 2.75rem tall, 1px transparent bottom border.
- **Hover:** bone-white with a strong hairline underline. **Current:** bone-white with a solid bone-white underline.
- Header is a hairline-bottomed bar: wordmark (name, Bricolage 600 at 1.125rem) left, nav right. Nav stays inline on small screens.

### Sheet (landing summary)
- A top-ruled list of three rows: Title-weight label left, tape-grey detail right. Hover shifts the label 0.6rem right and turns it lamp, detail turns bone-white (transform 0.35s on the shared ease).

### Rows (education, talents)
- Hairline-separated grid rows: grey period or level at left, strong Title name over grey detail, optional right-aligned grey note. Talent rows add a small grey dot before the level.

### Tracklist (PostRow)
- Number, title plus summary, date and read time. Hover shifts number and title block right 0.6rem, number turns lamp, title underlines.

### Article and Pager
- Prose in a single column with disc lists (grey markers), code blocks in Code Well with a strong hairline border and 6px radius. Pager is two title links under a strong rule; hover lamp.

### Entrance
- `rise` (0.9s, translateY 18px to 0, fade) staggered 110ms per item on the landing hero only. Disabled under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep the ground at #080808 and the ink at #ededea; use tape grey (#9b9b96) for everything secondary.
- **Do** reserve #ff5a3c for focus, selection and hover.
- **Do** divide content with 1px hairlines (14% inside lists, 34% for the opening rule).
- **Do** use Bricolage Grotesque with negative tracking for headings and Hanken Grotesk for text, with tabular numerals for numbers.
- **Do** make hover a 0.6rem rightward shift plus a color change, using the shared ease cubic-bezier(0.16, 1, 0.3, 1).
- **Do** keep placeholders visibly marked (dotted underline or italic) until real content replaces them.
- **Do** honor `prefers-reduced-motion`: no entrance, no hover shift.

### Don't:
- **Don't** use cards, boxes, shadows, gradients or icons; rules and type carry the structure.
- **Don't** use the lamp color as a resting fill or for large text.
- **Don't** add a filled or outlined button; the action is an underlined text link with an arrow.
- **Don't** drift to the dev-portfolio template look: gradient hero, skill cards, neon glow on black.
- **Don't** center body content or widen prose beyond 66ch.
