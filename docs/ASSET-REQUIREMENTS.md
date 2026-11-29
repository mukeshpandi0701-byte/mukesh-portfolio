# Asset requirements

## Approved portrait set

Milestone 3 integrates the supplied PNGs without editing their pixels:

| Asset | Use |
| --- | --- |
| `portraits/master.png` | Overlapping editorial image layer in the journey |
| `portraits/architectural.png` | Intro frame and hero background portrait |
| `portraits/studio.png` | Identity transformation and journey image layer |
| `portraits/rooftop.png` | Finale atmosphere |
| `character/front.png` | Full-body hero foreground |
| `character/three-quarter.png` | Intro match-cut pose |
| `character/side-walking.png` | Intro side-facing reveal; a static pose |
| `character/rear-walking.png` | Finale foreground pose; a static pose |

`src/data/assets.ts` holds the approved paths, dimensions and alt text. `CinematicMedia` uses Next Image for responsive resizing and modern-format delivery; originals in `public/assets/` remain unchanged. Transparent pose PNGs are rendered with `object-fit: contain` so browser image optimization retains their transparent contour.

The side and three-quarter poses remain as fallbacks; they are no longer combined as the intro when video is configured. `characterRegistry.motion` exposes named replaceable slots for `walkingEntrance`, `headTurn`, `rearWalkingExit`, and `laptopTransition`. Each slot accepts a still, video with a required poster, or a scroll-controlled sequence. `transparentVideo` remains a video slot. The supplied `public/assets/videos/entrance.mp4` is registered at `walkingEntrance`; `entrance-poster.jpg` is a direct frame from that video and `character/side-walking.png` is the fallback. The video source is muted, inline, non-looping, and has a 1.7-second startup limit. Autoplay rejection or slow startup uses the still fallback and speeds the timeline through to the hero.

Prepare `head-turn.webm`, `laptop-transition.webm` and `rear-exit.webm` only when approved media is available. For scroll-driven video include `scrollControlled: true`, a poster, and short footage with stable keyframes. If seeking stutters on target devices, supply an optimized ordered AVIF/WebP sequence and poster; the sequence renderer uses bounded memory and plays in both directions. Do not use separate unrelated still poses as a walking sequence.

The supplied entrance video is 1280×720 H.264 at 24 FPS, 6.037 seconds, and has no audio track. The original MP4 is not modified. Its poster is refreshed from the replacement clip. The responsive video frame uses a small top/bottom inset to preserve head and foot clearance while the mobile crop pans horizontally with the walk. The final turn is allowed to finish before the 0.64-second position/scale handoff. For future head-turn, laptop-screen and rear-exit footage, provide silent web-ready H.264/VP9 or alpha-capable WebM, a correctly framed poster, and a non-transparent still fallback. Confirm alpha playback on target browsers before relying on it. For a laptop-screen transition, supply a clean plate and composited screen replacement or an authored frame sequence; do not fake screen content by cropping a head-turn clip.

## Project media and publishing

Only use project screenshots, diagrams, or logos supplied and approved for publication. `ProjectShowcaseMedia` in `src/components/media/project-showcase-media.tsx` accepts desktop/mobile screenshots or a poster-backed demonstration video through each project's optional `media` object. Until those files are configured, panels use abstract typography and are labeled `VISUAL PLACEHOLDER / NO PRODUCT IMAGE`. Confirm project status, role, dates, links, and every case-study statement before removing verification labels. Email, GitHub, LinkedIn and resume destinations live in `src/data/profile.ts`; leave a value `null` until verified, and the corresponding public link is omitted.
