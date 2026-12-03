# Project memory

## Product intent & audience

- Single-page birthday site for "Glaimar", replicating a user-provided reference image: exact colors, texts, and composition.
- Romantic/personal occasion page; primary audience is the birthday person and their guests. Content in Spanish.

## Brand personality & voice

- Romantic, warm, celebratory; elegant typography (script/display pairing inferred from reference).
- Tone: intimate and affectionate (wishes, personal letter, surprise gift).

## Visual design & UX direction

- Palette: pink/rose tones per reference image; soft, feminine aesthetic with floral and candle imagery.
- Structure: four sections — welcome (hero with flowers/cake photos), wishes, personal letter, surprise detail (QR code).
- Interactions: smooth scroll navigation, pop-up/modal letter, surprise notice (teaser before QR reveal).
- Real photos chosen to match reference motifs (flowers, candles, cake).
- Responsive: mobile adaptation prioritized; quality/type checks passing.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + lucide-react; `@/` alias → `src/` (per `.bolt/prompt`); no extra UI/icon packages.
- Fidelity to reference image drives all design decisions; no independent art direction.
- Earlier corrupted image upload was resolved; valid reference received and used as the build source.

## Open questions & assumptions

- QR code destination URL unknown — placeholder/impl detail to confirm with user.
- Assumption: page is standalone single page; multi-page expansion not requested.
- Possible follow-ups: live deployment, real QR content, additional personalization (names, dates).