# GP3.9 – Friendship and shared experiences

Read PROJECT_CONTEXT.md v0.7 (especially 10.3, 10.9 and 15) and the existing Cursor rules. Implement only the presentation changes below. Inspect the active item definitions, inventory views, engraving views and Chapter 5 reuse before editing. The supplied public folder should already be merged into the project. Verify all four files exist before wiring them in.

## Artwork

- public/items/friendship-memory.png and public/items/experience-memory.png are transparent 512 × 512 item sprites. Use the existing base-path-aware asset convention. Retain the current item IDs, labels, accessibility and save format. Leave older assets in place.
- Use the sprites for both objects in inventory and quick slots. Keep existing slot dimensions, preserve aspect ratio and avoid cropping. In the selected item's description, enlarge the illustration to about 64–80 CSS px if space permits. Keep both actions reachable on small screens. Preserve existing selected styling. A quiet gold outline around the thumbnail only may indicate recognition using the existing engraving-discovery condition. Never signal recognition early.
- Share the asset references with existing Chapter 5 item rendering where it already uses these definitions. Do not redesign the clock, other memories, or global inventory UI.

## Magnified engravings

Only when viewing an engraving through the existing discovery or reread flow, replace the inner quote panel with the corresponding 3:2 close-up. Keep the existing modal title, explanatory text, close action and German strings. Display the quote and designation once as real HTML using existing data. The following lines are acceptance references only.

- public/items/friendship-engraving.webp
  Manche der schönsten Abende beginnen mit nur einem Glas.
  II · Freundschaft
- public/items/experience-engraving.webp
  Es kommt nicht darauf an, wohin wir gehen. Sondern darauf, dass wir gemeinsam unterwegs sind.
  III · Erlebnisse

Both backgrounds are 1080 × 720. Center a balanced multiline quote and a separate semibold designation in the middle 78% width, with about 14% top and bottom padding. Keep text clear of studs, mountains and ornaments. Use the existing readable serif stack at about 15–17 CSS px, line-height 1.35–1.4, and 12–16 px between quote and designation. Use dark brown #271304 over brass, light gold #FFE6A3 over leather. Keep solid fallback background colors with readable contrast. Do not bake text into images.

Use a content-sized panel with 3:2 as its preferred ratio. Allow height to grow for narrow screens or enlarged text, retaining the entire decorative border. Never truncate or shrink text to force a fit. Keep controls accessible and allow existing modal scrolling if necessary. Target 390 × 844 and account for 360 × 800 and 430 × 932.

## Behavior and verification

Preserve magnifier use, re-reading, notes, all existing gates, pickups, item persistence, chapter transitions and clock installation. Do not expose hidden quotes through alt text or other markup before discovery. No new state, dependencies, global refactors or changes to the personal letter.

Run npm run typecheck and npm run build. No automated tests, browser checks, dev server, Git operations, commit suggestions or documentation changes. Report changed files, checks and concise manual steps with expected results for both items before and after discovery, reopening, reload and later clock use. Do not reset the regular save.
