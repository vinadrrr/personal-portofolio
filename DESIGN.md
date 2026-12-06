---
name: Vinan Adriska Portfolio
description: A light editorial data-graphics portfolio where every project leads with its finding.
colors:
  paper: "#FCFBF8"
  ink: "#14202B"
  soft: "#3A4856"
  muted: "#4E5B68"
  rule: "#DAD8D0"
  signal-blue: "#1F5BFF"
  signal-blue-deep: "#1646CC"
  signal-blue-tint: "#E8EEFF"
  finding-orange: "#F05A0E"
  finding-orange-deep: "#B93C00"
  finding-orange-tint: "#FFEFE3"
  portrait-peach: "#FFE2CF"
  returning-teal: "#0B8F78"
  returning-teal-tint: "#E3F5F0"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  project:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "6px"
spacing:
  sm: "12px"
  md: "24px"
  lg: "48px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.signal-blue}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
---

# Design System: Vinan Adriska Portfolio

## Overview

**Creative North Star: "The Data Desk"**

The page reads like an editorial data story. A person is introduced by a chart that argues something, and each project opens with its finding before its method. Light paper ground, navy-tinted ink, and three chart inks do all the work. There are no card grids, gradients or glows; structure comes from hairline rules, axes, direct labels and full-width colored bands.

Source: direction "Data Desk" chosen by the owner from the safer hand of the roll (seed:d7e7b791933dff81). The roll ran degraded (no challengers) because Impeccable telemetry was off.

## Colors

Three inks carry meaning and are never used for decoration.

- **Signal blue** (#1F5BFF): the adaptive or trained thing, links, and the closing contact field.
- **Finding orange** (#F05A0E, text #B93C00): the problem or the finding, and "in progress" status.
- **Returning teal** (#0B8F78): reserved for the healthy side of a comparison; today it only tints the About band.
- **Ink** (#14202B) and **paper** (#FCFBF8) set text and ground. Muted text is #4E5B68 on paper (6.5:1).

Tinted bands (blue, orange, teal at about 10%) own whole sections and change per section. Contrast on tints stays above 4.5:1 for text.

## Typography

- **Archivo** (variable, self-hosted): headlines at weight 800 with tight negative tracking, chart labels and UI at 500-700.
- **Source Serif 4** (variable, self-hosted): narrative text at 1.1875rem, line-height 1.65, measure 62ch.
- Numerals are tabular. Headings use `text-wrap: balance`. No monospace.

## Layout

Left aligned, 1200px container, 5/8 gutters (mobile/desktop), 112px section rhythm (80px on mobile). A faint 24px dot grid sits behind the hero only. Charts are drawn in SVG at the container's real width and redraw on resize, so type never scales down on phones.

## Elevation & Depth

Flat. Depth comes from color bands and 1px ink or hairline rules. No shadows.

## Shapes

Square-edged content (images carry a 1px ink or rule border). Buttons use a 6px radius. No pill chips, no rounded cards.

## Components

- **Button primary**: ink fill, paper text, 48px minimum height; blue on hover.
- **Button line**: 2px ink outline, inverts on hover.
- **Text link**: bold Archivo with a 2px blue underline, 4px offset.
- **Chart**: direct labels, 1px hairline grid, ink baseline, values written on the bars. Charts only show real figures from the owner's files (traffic README, DataFest slides). The page has no authored entrance motion.
- **Ruled index**: projects below the featured ones are rows between hairlines (title, description, links), not cards.
- **Featured project band**: inside the Projects section, the first projects (traffic lights, then DataFest) each get a full-width tinted band with an h3 project title one step below the section heading. They are not in the navigation.
- **Portrait**: the transparent-background photo sits on portrait peach, about as tall as the hero text column on desktop.

## Do's and Don'ts

**Do**
- Open every project with its finding, and say what Vinan did.
- Label anything illustrative as such, next to the chart.
- Keep the accent colors tied to their meaning.

**Don't**
- Don't state a result, placement or award that isn't in the owner's files.
- Don't add cards, gradient text, eyebrows above headings, section numbers, or glow.
- Don't add scroll-triggered entrance animation to every section.
- Don't add illustrative or simulated charts that could be read as the owner's results.
