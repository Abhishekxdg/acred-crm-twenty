# ACRED CRM: how it looks and works

Reference: the Builder's Brief of 29 Dec 2026, and `Code/acred/Acred-os simple`. Light only. Geist. One orange.

- **Grid** 8, half step 4. Inside a card 12 to 16, between cards 16, between sections 24.
- **Type** 40/48 the one number, 28/32 screen, 18/24 section, 14/20 body and names, 13/20 detail, 12/16 labels. Weight 400, 500, 600.
- **Corners** 8 control, 12 inside a card, 16 card. **Touch** 44 px on phones, 40 on a laptop.
- **Colour** `#f0823e` for the one main action or number; black for what is selected; red, amber, green only with a word.
- **Every screen**: one answer first. Lists are cards (`src/lib/cards.tsx`), the pipeline is a board (`board.tsx`).
- **Pop-ups, never side panels.** Ours: `Sheet` in `src/kit/kit.tsx`. Twenty's side panel is turned into one by `skin/parts.css`.
- **Add forms ask only what is needed to start** (`src/lib/forms.tsx`). The rest is filled in on the record.
- **Nothing is guessed.** An unknown says "Unknown"; a rate or term Admin has not entered says "Not set" and is not calculated with.
- Widths follow the component (`@container`), so a pop-up lays out like a phone. Classes start with `ak-`.
