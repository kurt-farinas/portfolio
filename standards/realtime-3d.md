# Realtime 3D standards

Written 2026-12-22 for card #502; every link was opened that day. Rules marked "project rule" come from measuring this room, not from the documentation.

## Lights and shadows

1. Every shadow-casting light draws all shadow-casting objects one more time. Keep to two in this room, and never let a point light cast shadows: it draws the scene 6 times. — [three.js manual, Shadows](https://threejs.org/manual/pages/shadows.html).
2. A bigger shadow map looks better and costs more. Use the smallest that looks right; here 1024 for the lamp and 512 for the window. — [three.js docs, LightShadow `mapSize`](https://threejs.org/docs/pages/LightShadow.html).
3. When little moves, do not redraw shadows every frame: turn `shadowMap.autoUpdate` off and set `needsUpdate` when something changed. — [three.js docs, WebGLRenderer `shadowMap`](https://threejs.org/docs/pages/WebGLRenderer.html).

## No stalls

4. Changing the number or types of lights, or whether shadows are used, builds new shader programs and can freeze the picture, most of all on Windows. Change strength (down to 0) and colour instead. — [three.js manual, How to update things](https://threejs.org/manual/pages/how-to-update-things.html).
5. If a light must be hidden to save work, prepare both states behind the loading panel with `compileAsync`. — [three.js docs, WebGLRenderer `compileAsync`](https://threejs.org/docs/pages/WebGLRenderer.html).
6. Draw frames only when something changes. — [three.js manual, Rendering on demand](https://threejs.org/manual/pages/rendering-on-demand.html).

## Material pictures

7. Work out material patterns once, in a small picture, not for every pixel of every frame. Pictures can use mipmaps, which keep far surfaces calm and cheap; noise in a shader cannot. — Project rule.
8. A picture takes width x height x 4 x 1.33 bytes on the graphics chip, however small its file is. Keep room pictures at 512px, and 1024px only for the desk. — [three.js manual, Textures](https://threejs.org/manual/pages/textures.html).
9. Colour pictures are marked sRGB; bump (normal) pictures are not. — [three.js manual, Color Management](https://threejs.org/manual/pages/color-management.html).
10. Free a picture with `dispose()` when the room closes; three.js does not do it by itself. — [three.js manual, How to dispose of objects](https://threejs.org/manual/pages/how-to-dispose-of-objects.html).

## Measuring

11. Compare a change with the previous build on the real graphics chip, the two taking turns (live-branch, branch-live), and use the middle of 6 runs: single runs vary. Slowing the processor does not strain the graphics chip, so also measure a large window. — Project rule.
12. A room that lowers its own resolution can hide a slowdown, so record the canvas width next to the frame times. — Project rule.
13. Compare how busy the page is, not the middle or slowest frame time. Frame times jump in steps of 16.7 ms, so a 10% limit on them is finer than their own noise: on 2026-12-25 the live version failed against itself on 4 of 6 lines. — Project rule.
14. Limits of `scripts/speed-gate.mjs`, for the still room and for a pointer moving over it: busy time per second at most 15% above live, mean time between frames at most 10% above, at most 2 more frames over 50 ms, and the canvas never narrower. A line outside is a fail and is written down as one. — Project rule.
15. Check the measure itself when it changes: live against live must pass, and live against live with `EXTRA_MS=2` (2 ms more work in every frame) must fail. On 2026-12-25 it failed both: one of six live-against-live lines failed, and the slowed idle line passed. Do not rely on its verdict until this check passes. — Project rule.
