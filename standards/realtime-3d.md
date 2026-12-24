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

11. Compare a change with the previous build on the real graphics chip, the two taking turns, and use the middle of at least 3 runs: single runs vary. Slowing the processor does not strain the graphics chip, so also measure a large window. — Project rule.
12. A room that lowers its own resolution can hide a slowdown, so record the canvas width next to the frame times. — Project rule.
