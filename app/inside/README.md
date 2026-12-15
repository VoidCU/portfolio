# /inside — scroll-driven motion comic

`MotionComic.tsx` is a continuous story driven by native document scroll and Framer Motion scroll values. No wheel interception, slide navigation, body scroll lock or mandatory gesture gates. Scroll backwards to reverse the camera choreography.

Six pinned shots:

1. Exterior zoom through a window, crossfade into a student's room; class 5 / low-spec laptop origin.
2. Descend into the laptop, reveal a computer window and text, dissolve to hands at the keyboard.
3. Five project windows rise and rotate through frame with real project destinations.
4. Founders: a late-night Kathmandu studio plate; the ventures and roles reveal one by one.
5. Chitwan: a moonlit camera-trap plate; a detection box locks onto the tiger before the Kairos Technologies copy appears.
6. Pull back over Kathmandu rooftops to contact and project links.

Scene artwork: `public/assets/motion/origin-sheet.webp`, built-in imagegen output encoded to WebP. Four environmental shots, with one distant back-facing figure and no repeated portraits. Full prompt: `art-prompt.md`. The windows, rain, terminal, cursor, audio waveform, birds, captions and project frames are separate animated elements. The generated images are static plates; this is motion-comic compositing, not a video file.

The user's corrected biography is authoritative: began using a computer in class 5 with a low-spec laptop. The old internet-café origin is not used.


## Accessibility and lifecycle

There is one version of the story; the separate static reduced-motion version was removed. `prefers-reduced-motion` still stops the looping CSS animations (rain, cursor, birds), while scroll-driven camera moves stay because they follow the reader's own scrolling. Native PageDown, Space, touch, wheel, scrollbars and anchor navigation remain available. Hidden project windows are inert, so their links cannot receive focus until the window appears. Ambient animations pause outside their scene and when the document is hidden. Scroll observers are cleaned up on unmount. No new dependencies or third-party runtime requests.

## Checks

- `tests/inside.spec.ts`: forward/reverse scroll transforms, laptop/caption reveal, project links, native wheel navigation, corrected biography, reduced-motion preference, cleanup and mobile overflow.
- Full portfolio regression suite, TypeScript, ESLint and production build.
