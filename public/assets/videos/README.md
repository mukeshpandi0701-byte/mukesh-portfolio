# Cinematic video asset drop

The approved entrance clip is registered in `src/data/assets.ts`. The original video remains unchanged.

- `entrance.mp4` — supplied silent H.264, 1280×720 at 24 FPS, 6.037 seconds.
- `entrance-poster.jpg` — first frame extracted from the supplied MP4 for its poster/loading state.
- The intro uses the approved `character/side-walking.png` cutout if autoplay is rejected, playback fails, or startup exceeds 1.7 seconds.
- The responsive video frame keeps 4–5% head and foot clearance; the final turn then scales and shifts to match the existing full-body hero portrait during the theme-aware handoff.
- Add head-turn, laptop transition, and rear-exit footage only when approved; keep it silent and provide a poster and still fallback for each.
- Test alpha-capable WebM on target browsers before relying on transparency. Provide a non-alpha MP4 or PNG fallback.

Do not add unrelated static poses as synthetic motion frames. If scroll seeking is unstable, use a curated AVIF/WebP image sequence with a poster instead.
