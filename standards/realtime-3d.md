# Realtime 3D standards

Written 2026-12-22 for card #502; every link was opened that day; the Reflections section and its links are from 2026-12-25. Rules marked "project rule" come from measuring this room, not from the documentation.

## Lights and shadows

1. Every shadow-casting light draws all shadow-casting objects one more time. Keep to two in this room, and never let a point light cast shadows: it draws the scene 6 times. — [three.js manual, Shadows](https://threejs.org/manual/pages/shadows.html).
2. A bigger shadow map looks better and costs more. Use the smallest that looks right; here 1024 for the lamp and 512 for the window. — [three.js docs, LightShadow `mapSize`](https://threejs.org/docs/pages/LightShadow.html).
3. When little moves, do not redraw shadows every frame: turn `shadowMap.autoUpdate` off and set `needsUpdate` when something changed. — [three.js docs, WebGLRenderer `shadowMap`](https://threejs.org/docs/pages/WebGLRenderer.html).

## No stalls

4. Changing the number or types of lights, or whether shadows are used, builds new shader programs and can freeze the picture, most of all on Windows. Change strength (down to 0) and colour instead. — [three.js manual, How to update things](https://threejs.org/manual/pages/how-to-update-things.html).
5. If a light must be hidden to save work, prepare the state being shown behind the loading panel with `compileAsync` and, where the browser compiles beside the page (`KHR_parallel_shader_compile`), the other one right after (project rule, card #556). — [three.js docs, WebGLRenderer `compileAsync`](https://threejs.org/docs/pages/WebGLRenderer.html).
6. Draw frames only when something changes. — [three.js manual, Rendering on demand](https://threejs.org/manual/pages/rendering-on-demand.html).

7. Starting a 3D room freezes the page, so paint something first: a picture of the room, and the 3D code only after the browser has drawn it. — Project rule, 2026-12-26.
8. Movement nobody watches costs battery and heat: stop asking for frames after 10 s without input, and take the time asleep off the clock, so nothing jumps on waking. — Project rule, 2026-12-26.

## Material pictures

9. Work out material patterns once, in a small picture, not for every pixel of every frame. Pictures can use mipmaps, which keep far surfaces calm and cheap; noise in a shader cannot. — Project rule.
10. A picture takes width x height x 4 x 1.33 bytes on the graphics chip, however small its file is. Keep room pictures at 512px, and 1024px only for the desk and the framed work people lean in to read. — [three.js manual, Textures](https://threejs.org/manual/pages/textures.html).
11. Colour pictures are marked sRGB; bump (normal) pictures are not. — [three.js manual, Color Management](https://threejs.org/manual/pages/color-management.html).
12. Free a picture with `dispose()` when the room closes; three.js does not do it by itself. — [three.js manual, How to dispose of objects](https://threejs.org/manual/pages/how-to-dispose-of-objects.html).

## Reflections

13. Shiny things need something to reflect; without it metal and glass look like dark paint. Three.js first blurs a reflection for every roughness, from a mirror to fully rough. — [three.js docs, PMREMGenerator](https://threejs.org/docs/pages/PMREMGenerator.html).
14. Do that blurring once in a script and ship the picture in the finished layout, instead of drawing the room six times and blurring it on every visit. The layout is internal to three.js (`cube_uv_reflection_fragment`, read in version 0.186.1), so check the reflections by eye after a three.js update. — Project rule.
15. Draw glass once: a see-through material with darker edges and the reflection on top. `MeshPhysicalMaterial` costs more per pixel. — [three.js docs, MeshPhysicalMaterial](https://threejs.org/docs/pages/MeshPhysicalMaterial.html); the once-only glass is a project rule.

## Measuring

16. Compare a change with the previous build on the real graphics chip, the two taking turns (live-branch, branch-live), and use the middle of 6 runs: single runs vary. Also measure a large window, which strains the graphics chip. — Project rule.
17. A room that lowers its own resolution or stops its motion hides a slowdown. Throw such a run away: check the canvas width of every frame and the "lighter view" link, because the width goes back up by itself. — Project rule.
18. Measure what one room frame costs, not how many frames come out or how busy the page is. Frame times jump in steps of 16.7 ms, and a page that is already busy all the time cannot get busier: on 2026-12-25 both ways failed when live was compared with itself. — Project rule.
19. Limit of `scripts/speed-gate.mjs`: processor ms and graphics ms per room frame at most 10% above live, for the still room and for a pointer moving over it, at 1440x900 and 2560x1440. One exception: processor ms with the moving pointer may be 15% above, because pointer moves land unevenly between frames. A line outside is a fail and is written down as one. — Project rule.
20. Check the measure itself when it changes: live against live must pass, and live against live with 15% extra processor work in every room frame (`EXTRA_MS`) must fail its processor lines. On 2026-12-25 the slowed build was caught on both lines, but live against live failed 1 of 8 lines (2560x1440, moving pointer, processor: 11.2% above). That line's limit became 15% from those runs, before any new part was measured; the added work showed as 19% there, so it is still caught. Do not loosen it again. — Project rule.
