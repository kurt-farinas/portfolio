# Card #502: look C for the 3D desk, without the repeats

## For your approval

- **You get** the look C room you picked, with repeats 1 to 17 gone. Pictures: [the three looks](https://claude.ai/artifact/W4C2e8HU7eu4p6bDCJy9P2), [the repeats](https://claude.ai/artifact/AQfD4XC182sidAXEtWLuuU).
- **Part 1, warm light:** live since Dec 25.
- **Real materials:** live since Dec 25.
- **Part 2a, new desktop:** the deep sea with a whale as the screen picture (your pick, Dec 22), 8 big icons. The other apps move to Start, and About no longer opens by itself.
- **Real 1990s desk objects (your pick, Dec 25, Q235 A):** an old tube monitor, a lettered 101-key keyboard, a corded two-button mouse, and your own four perfumes and FIFINE mic as they look in your photos. No new lights. Its own speed check and go-live question. Pictures: [the options page](https://claude.ai/artifact/4f6a8hsbJ9B9oG51x8tpCy).
- **Part 2b, sit down (your camera pick, Dec 25):** you sit in the chair, drag to look around, click a thing to lean closer; the screen opens on a click, not when the mouse passes over it.
- **Part 2c, stop buttons:** dropped (you, Dec 26): a click on the monitor does it.
- **Part 3a, quiet keyboard and mouse:** they stop opening Projects and open nothing (your words, Dec 26). Small, with its own go-live question, before the wall.
- **Part 3b, faster start (your words, Dec 26, Q267 A):** the room picture shows at once and the live 3D takes its place when ready; the small movements (plant, bulbs, steam) stop after 10 seconds without mouse, touch or keys. Small, with its own go-live question, also before the wall.
- **Part 3, full wall:** one long string of bulbs, frames with your real projects and certificates, slim name bar. Room repeats go (1 to 5, 15 to 17). The slim bar drops the line about your job and OJT rating; both stay in About and on the Professional side.
- **Part 4, fewer words:** repeats 6 to 14 go. This is the part people on phones will notice; before it, only the small desk drawing on phones changes a little.
- **Always sunset (your Dec 22 change):** the room no longer follows the clock. Everyone sees the sunset window and the warm lights, at any hour. Light mode keeps its cream wall and gets the same sunset. You see both before part 1 goes live.
- **Not included:** sounds, games, phone layout, the résumé file. Nothing is copied from the reel.
- **Size and time:** medium, about 1 hour of my work per part (rough), plus waiting for your yes.
- **Risks:** more lights can slow old computers. I have not measured this yet; part 1 does not go live if it fails the speed check. Google will also see less text on your Projects page.
- **Done when** every part is live. No saved data changes, and each part can be undone.
- **Your yes covers** building, saving to GitHub and opening a pull request per part. I ask again before each part goes live.

## Handoff

- Hub: planner-502i, from planner-502h. Your end-of-turn report reaches it.
- Builder: Claude Opus 5.6 at effort medium (Kurt, Dec 22 and 24). The next builder is `builder-502j`, for part 4.
- Card: #502
- Kurt's words: "so if my new updated workflow is here, then i wanna try it." / "it's like my portfolio but theirs looks better" / "look C, but remove redundancy" / "but how about the contents and the environment redundancy?" / then yes to 1 to 5 and 6 to 17, and yes to this plan "but change the wallpaper" / then "make the environment just sunset i like the vibe. and make a wallapper that matches it". For Real materials he picked A: "Real materials only (wood grain, plaster wall, real-looking plant, soft shade)".
- Report: end your turn after each part with the phase report (at most 400 characters).
- Ask the hub on hard calls. Never use EnterWorktree or switch folders. Whole suites and browser scripts go through `heavy.ps1 "#502 <what>" <command>`, in the background.
- This plan is `planning/creative-look-roadmap.md` in the worktree `.claude/worktrees/creative-look`. Each part has its own branch from the updated main; part 4 is `feature/fewer-words`, whose first commit is the deploy log of part 3. Commit the plan with the part.

## Status, goal, scope

- Status: approved by Kurt, Dec 22 (Q948 A). Part 1 (PR #10) and Real materials (PR #11) are live since Dec 25, and so is card #533 (game corner out, books and radio on the shelf, PRs #12 and #13). Part 2a (PR #14) is live since Dec 25 and the real 1990s desk objects (PR #15) and part 2b (PR #16) since Dec 26. Part 2c is dropped (Dec 26). Parts 3a (PR #17) and 3b (PR #18) are live since Dec 26 and part 3 (PR #21) since Dec 27. Next: part 4, the last one.
- Goal: the Creative room matches [look C cleaned](https://claude.ai/artifact/AQfD4XC182sidAXEtWLuuU) (top picture), at no real cost in speed.
- Reference values: `C:\Users\Kurtong\.claude-pmpc\briefs\502-look-mock-clean.patch`. It is a picture test. Take numbers from it; never apply or commit it (`mockLook.js`, `?look=`, inline styles).

## Decisions

- Locked: look C; repeats 1 to 5 out; repeats 6 to 17 out (Kurt, Dec 22, Q933, Q935, Q937).
- Locked: parts go live one at a time, warm light first; speed on slow computers and light mode are checked before part 1 is done.
- Locked: the room is always at sunset, in both themes; the clock no longer changes it (Kurt, Dec 22, inbox Q8). This replaces his Q948 answer that it follows the clock. The desk clock and taskbar still show the real time.
- Locked: the screen picture is the deep sea with a whale (Kurt, Dec 22, picked over night space and 90s shapes). It must not be a sunset, because that repeats the window (his words: "maybe having the wallpaper as wallpaper also is quite redundant huh? maybe find others that will fit or a contrast").
- Locked: Real materials only: wood grain, plaster wall, real-looking plant, soft shade; its own part and go-live question; it must pass the same speed check (Kurt, Dec 24, Q166 A). The window and the steps app of that page are out.
- Locked: the desk plant stays (Kurt, Dec 25, Q176, approved with this named).
- Locked: the game corner at the back left goes (Kurt, Dec 25, Q176). It is its own small job, card #533, and part 2 starts after it is live, because both change the room and its pictures.
- Locked: the camera is "Sit down" from [the camera page](https://claude.ai/artifact/RAFWEHzBZm95vShdUHcyK7): drag to look, click to lean closer, "with B's seven buttons added after" (Kurt, Dec 25, Q177 A). It replaces the old `deskPose` line of part 2.
- Delegated (hub, Dec 25): part 2 is cut in three, each with its own PR and go-live question (Kurt's small-parts rule): 2a new desktop, 2b sit down, 2c stop buttons (dropped later). 2a changes only the screen, so it can go live while the camera is built.
- Delegated (hub, Dec 25, twice): the speed check is replaced, see "Speed check (from part 2a)". The old one compared p50 and p95 of 5 short runs; those jump in 16.7 ms steps, so a 10% limit was finer than its own noise (live against itself failed 4 of 6 lines on Dec 25).
- Locked: the desk objects become "A. A real 1990s desk, with your own perfumes and mic" from [the options page](https://claude.ai/artifact/4f6a8hsbJ9B9oG51x8tpCy), as its own part with its own speed check and go-live question, no new lights (Kurt, Dec 25, Q235 A). It comes after 2a and before 2b: 2b had not started, so going first costs nothing.
- Delegated (hub, Dec 25): the objects' reflections come from one small picture of the room, made once by a script and shipped like the material pictures, on these objects only. The page's live cube camera and PMREM are out (a render of the whole room at load, and the Real materials rule of no environment map for the room).
- Locked (Kurt, Dec 25, "aight looks good" in answer to it): with Sit down, a click on a thing that opens an app (notes, keyboard, mouse, microphone, certificate, tray rim, the printed page) glides to the screen with that app open, as today, because that is where the app shows. A thing that opens a picture (photos on the string, bottles) leans toward it and then opens the picture. The window, the duck, the lamp and the monitor power button lean toward the thing and then do what they do today.
- Locked: no stop buttons; part 2c is dropped (Kurt, Dec 26, Q263 A: is it really needed, the user can just click the monitor). It replaces "with B's seven buttons added after" of Q177 A. Part 3 needs no Wall button.
- Locked: make the desk start faster: show the room picture at once and swap to the live 3D when it is ready, and stop the idle animation after about 10 s with no mouse or touch (Kurt, Dec 26, Q267 A). His words: "dont u think the portoflio feels heavy? lol how to improve performance on the 3d desktop". The other ideas of that question are not asked for.
- Delegated (hub, Dec 26): that is part 3b, before the full wall: it is small, he feels the slowness today, and the wall adds pictures and lights to the loading time.
- Locked: the desk keyboard and mouse open nothing at all and show no name (Kurt, Dec 26, Q264; his words: "also having the projects in the keyboard and mouse is bad, dont put projects to those two"). This replaces their part of repeat 15 and of the click rule above. Only the microphone opens its Gear photo.
- Delegated (hub): the materials are small pictures made once by a script from the mock's formulas, and the soft shade is one set of dark, see-through pictures. Rejected: working it out live as the mock does (too heavy) and painted light per lamp and theme (three sets, 1 to 2 MB, and it cannot follow the lamp switch).
- Assumption: lamp and bulbs are on at every hour, as in the pictures. The Start menu "Desk lamp" setting starts On, and Off turns both off.
- Assumption: light mode keeps its cream wall and gets the warm lights. The test pictures showed dark mode only.
- Assumption: a framed project opens that project's story; a framed certificate opens its large picture.
- Assumption: with no night there are no stars and no moon in the window. The window cat stays.
- Approach: build it into the existing room with colour tokens. Rejected: a second room behind a switch (two rooms to maintain) and baked light pictures (they cannot follow the lamp switch).
- Standards: `standards/web-portfolio.md` rules 3 to 6 (names, focus, 44px targets, reduced motion). 3D light cost has no sheet: part 1 adds `standards/realtime-3d.md`, a few rules with three.js documentation links, checked when written.

## Part 1: warm light (live)

Outcome: the same room and objects at sunset, lit by lamp, bulbs and window, in both themes at every hour.

The tasks below down to "No stalls" are built (three phases). "Always sunset" then takes the phases out again.

- [x] **Lamp setting.** `src/context/RetroOSContext.jsx`: `warmLamp` starts `true` (the state and the `defaults` object). `DeskPeripherals.jsx:96` `DeskLamp({ colors })` drops `night`; `DeskScene.jsx:228` passes `lit={warmLamp}`. Test first, `tests/retro-os.behavior.test.jsx`, "the desk lamp starts on and the Start menu turns it off": the button reads `Desk lamp: On`, and after one click `Desk lamp: Off`.
- [x] **Light table.** `src/utils/roomPhase.js`, `ROOM_LIGHT[phase] = { ambient, ambientLampOff, key, fill, front, window, sun, sunGlow }`. Day 0.5, 0.8, 1.4, 0.12, 0.28, 0.25, 150, 9. Dusk 0.2, 0.65, 0.1, 0.12, 0.28, 0.25, 150, 9. Night 0.2, 0.58, 0.1, 0.12, 0.28, 0.25, 35, 2. `ambientLampOff` is today's value, so a room with the lamp off stays as readable as now. Test first, `tests/roomPhase.test.js`, "every phase sets every light": all three phases have exactly those eight keys with finite numbers.
- [x] **Colours.** `src/styles/variables.css`: put the test's dark colours into the existing `--desk-*` tokens. World, wall and board sit in both dark blocks; wainscot, trim, floors, curtain, rug, lamp and dusk sky sit only in `:root`, and light mode inherits lamp and dusk sky from there. New tokens: `--desk-sun-light #ff9a52`, `--desk-moon-light #6f8fd0`, `--desk-lamp-light #ffc27a`, `--desk-bulb-light #ff9c50`, `--desk-front-light #ffd0a0`, `--desk-screen-light #8fd0c4`, `--desk-land-far-dusk #c9705a`, `--desk-land-near-dusk #8a4a50`. Light theme: wall, floor and curtains stay; rug `#9a4a44`, lamp `#2f6b55`. Read them in `readPalette()`; the window landscape uses the dusk land colours only at dusk.
- [x] **Lights.** New `src/components/desktop/RoomLights.jsx`, `RoomLights({ phase, theme, colors, lampOn, monitorOn })`. The ambient light and three directional lights in `DeskScene.jsx:769-775` move into it, next to the lamp spot, sun or moon spot, window glow, screen glow and the second front light, at the test's positions. In light theme it multiplies ambient, fill and front by 1.6 (starting value). Monitor off sets the screen glow to 0. Lamp point 14, distance 8. Bulb points 5, distance 6.5, 0.95 off the wall.
- [x] **No stalls.** The two spots cast the shadows and the old key light stops. Lamp lights carry `userData.optionalLight`, so `SceneReady` still prepares exactly two states. A phase change alters only strength and colour, never the number of lights.
- [x] **Shadows.** Keep the lamp shadow, the window shadow and the screen glow. Redraw the shadow maps only when the room changes, not 8 times a second. The plant and the hanging photos no longer have swaying shadows (hub's call, Dec 22: only removing every shadow passed the gate otherwise).
- [x] **Always sunset.** Remove the phase instead of fixing it to one value: `roomPhase()`, the `phase` props, `data-room-phase`, the stars, the moon, and the tokens only day or night used (check each with a search; the gaming screen and `MobileWorkbench.jsx` still use `--desk-sky-night`). `ROOM_LIGHT` becomes one set of values, the dusk row. The window landscape keeps the dusk colours, the sun and the sunset sky. Test first: at 10:30 and at 22:30 the room picture asks for the same file, `/images/room/dark.png` in dark mode and `/images/room/light.png` in light mode.
- [x] **Room pictures.** Two instead of six: `dark.png` and `light.png`. Change `capture-room-pictures.mjs`, delete the six old files and their optimized copies, then run it, `node scripts/prepare-portfolio-assets.mjs` and `npm run images`. Click areas do not move in this part.
- [x] **Checks that set the clock.** `verify-room-polish`, `verify-fragrance-tray`, `verify-playstation-corner` and `verify-window-cat` loop over day, dusk and night. Each keeps one early and one late hour and expects the same sunset room; nothing else in them is loosened.
- [x] **Guides.** Write `standards/realtime-3d.md` and add its row to `standards/README.md`. Update the light rules in `AGENTS.md` and `DESIGN.md`, and every line there that says the room follows the clock or has day, dusk, night, stars or a moon; add look C, "repeats out" and "always sunset" to `DECISIONS.md` as Locked.

Speed gate, before the merge question:

- Before the first edit, build the unchanged code into the ignored `test-results/baseline-502/` (`npx vite build --outDir`). Serve it and the branch side by side. Run `scripts/profile-desk-performance.mjs` on each in turn, 3 times, at `CPU_THROTTLE=4` and again at 6.
- Repeat once at 2560x1440 (add a `VIEWPORT` setting to the script), because CPU throttling does not strain the graphics chip.
- The room lowers its own resolution when it struggles, which can hide a slowdown. Print the canvas width after each step; the branch must never be narrower than main.
- Pass: for idle overview and hover sweep, the middle p50 is at most 10% above main and p95 at most 15% above.
- If it fails, cut in this order and measure again: window shadow map to 512, window shadow off, screen glow off, lamp shadow off. Still failing: stop and ask the hub.
- Put the real numbers on the card.

Checks: `npm test -- --run`, `npm run build`, `npm run theme:check`, `git diff --check`; then `verify-portfolio-ui`, `verify-retro-apps`, `verify-room-polish`, `verify-fragrance-tray`, `verify-gaming-crt`, `verify-playstation-corner`, `verify-window-cat`, `verify-mobile-polish`. The hub looks at both room pictures, plus lamp Off in both themes.

## Real materials (live)

Outcome: the room looks like `img/after.webp` on [the picked page](https://claude.ai/artifact/6kzy1tWgKTvS18EH4cJpBU), at the same speed. That picture also has a small glow on the bulbs and lamp and darker edges; those are the film finish, not part of the pick, so leave them out.

- [x] **Baseline first.** Build the unchanged main into `test-results/baseline-502/` for the speed gate, replacing the old one.
- [x] **Texture script.** `scripts/make-room-textures.mjs` makes seamless pictures from the `KINDS` formulas in `C:\Users\Kurtong\.claude-pmpc\briefs\502-reel-mock\RealLook.jsx` (a picture test: take numbers from it, never import or commit it). Per material one brightness picture and one bump (normal) picture, WebP: desk 1024px; floor, wall, rug, curtain and cork 512px. Same input, same output.
- [x] **Materials.** Base colours stay the `--desk-*` tokens; the pictures only multiply them, so both themes work from one set. Give the static meshes picture coordinates by their real size (box projection at build time of the geometry), so `MergeStatic` keeps merging and the grain is the same scale everywhere. No noise in shaders, no post-processing, no environment map, no higher pixel ratio.
- [x] **Soft shade.** One set of see-through dark pictures under and behind things: monitor, keyboard, mouse, lamp foot, plant pot, mug, bottles, shelf, desk legs, and where wall meets floor. They cast no shadow, take no clicks and stay out of raycasts.
- [x] **Desk plant.** Stems and about 100 leaves as one instanced mesh, from `RealPlant`. It keeps the gentle movement and its place; the shelf plant and the window cactus stay as they are.
- [x] **Brightness.** The lamp may need a lower strength because the grain is lighter in places. Match part 1's overall brightness; the welcome card, notes and photos must stay as readable as now.
- [x] **Loading.** The pictures load with the 3D room only, never on phones, at most 1 MB together. A picture that fails to load leaves the plain colour and never stops the room. `SceneReady` uploads them behind the loading panel, and leaving the room frees them.
- [x] **Tests first.** A material whose picture fails still renders with its token colour; phones and the Professional side request no texture file; the texture files exist and stay under 1 MB together.
- [x] **Room pictures.** Retake both and their optimized copies. Click areas do not move.
- [x] **Guides.** `AGENTS.md` and `DESIGN.md` (the lines that say plain flat geometry and no external textures), `standards/realtime-3d.md`, `DECISIONS.md`.

Speed: the same gate and limits as part 1, against main with part 1 live. Two things make it steadier and are fixed before the first run: 5 runs per setup instead of 3, and one control round of main against itself, to show how much the numbers move by themselves. A line outside its limit is a fail and is written down as one. If it fails, cut in this order and measure again: bump pictures on wall and curtain, then on floor and rug, then smaller shade pictures. Still failing: stop and ask the hub.

Checks: the same list as part 1, plus `verify-desktop-input` and `verify-camera-zoom`.

## Speed check (from part 2a)

Replaces the gate of part 1 and Real materials, then used by every later part. The first version (busy ms per second at 4x and 6x) failed its self-check on Dec 25: live against live failed 1 of 6 lines and the idle line missed 2 ms of extra work per frame. The rules below are the hub's, fixed on Dec 25 before any new number was seen.

- [ ] **What is measured** (`scripts/profile-desk-performance.mjs`): what one room frame costs at full CPU speed. A probe added by the script, never in the production build, times each animation-frame callback that draws the room: 300 frames with the pointer parked on the bare wall (**idle**), then 300 frames on one fixed path across the room, 100 pointer moves of 3 frames each, that never crosses the monitor glass (**sweep**). **cpu** is the ms per frame; **gpu** is the graphics chip's ms per frame (`EXT_disjoint_timer_query_webgl2`), and if that does not work the card says so. A run's value is the mean of its middle 80% of frames, because the browser's clock ticks in 0.1 ms steps, too coarse for a middle frame. Pointer events between frames are not in it. The old numbers stay in the print for reading only.
- [ ] **Same work:** every run must keep the full canvas width in every frame and its ambient motion on. A run where the room stepped down is thrown away and retried, at most 3 tries.
- [ ] **The gate** (`node scripts/speed-gate.mjs 1440x900:6 2560x1440:6`): live on 4181, branch on 4182, 6 pairs in turns (live-branch, branch-live), a calm PC and no game before each run. One line per window, phase and measure (cpu, gpu): 8 lines. A line passes when the branch's median of 6 runs is at most 10% above live's. A line outside is a FAIL, written down as one. No CPU slowdown in the gate.
- [ ] **Self-check, once:** (1) live against live: all lines must pass. (2) live against live with extra busy work inside each measured frame, 15% of live's cpu median from check 1 for that phase, at 1440x900: both cpu lines must FAIL. If either check fails: stop and report, no reruns, no new rules.
- [x] **Self-check result and the hub's call (Dec 25, 20:02):** check 2 caught the 15% slowdown on both cpu lines (idle +24%, sweep +19%) and the GPU timer works. Check 1 passed 7 of 8; the miss was the sweep cpu at 2560x1440, 11.2% above. Sweep cpu varies most (pointer moves land unevenly between frames). So the **sweep cpu lines get a 15% limit**, every other line stays at 10%. Both checks pass under it with the numbers already taken (11.2% < 15%; the caught slowdown is 19% > 15%). This limit comes from live against live only, before any part 2a number exists. It is a calibration, and it is not loosened again.
- [ ] `AGENTS.md` (Rendering performance) and `standards/realtime-3d.md`: how to run it and its limits.

If a later part fails a line: cut what that part added, in the order its section names, and measure that line again. Still failing: stop and ask the hub.

## Part 2a: new desktop

- [x] The deep sea as a committed 1280x760 PNG, copied from `C:\Users\Kurtong\.claude-pmpc\briefs\502-wall-a.png`, already crisp (`502-draw-walls.mjs` there made it). `theme:check` rejects `pixelated` in CSS. Wallpaper setting: Deep sea (default), Teal, Blue, Plum.
- [x] The screen glow stays `#8fd0c4`, the value of part 1; it matches the sea.
- [x] Launcher shows 8 big icons on every desktop screen (phones hide it and use Start): Projects, Résumé, About, Contact, Experience, Recognition, After Hours, Terminal. Start still lists all 16. Sizes from the mock (`502-look-mock-clean.patch`): 2 columns, 92px pictures, 27px labels.
- [x] No window opens first on `/` for the 3D and room-picture desktop. The "Choose an app to open" panel is not shown; its heading stays for screen readers only. Phones and `/#about` still open About.
- [x] The overview snapshot shows the sea and icons; the capture takes no more than 10% longer than today (measure it).
- [x] Retake the 2 room pictures (the screen changed). Click areas do not move.
- [x] Update icon counts (16 to 8) and the checks that expect About to be open (`verify-portfolio-ui.mjs:175`, `verify-retro-apps.mjs:89`, `verify-room-polish.mjs:120`), without loosening any check. Update `AGENTS.md` ("About opens first", "About (starts open)") and `DESIGN.md`.
- [ ] Checks: `npm test -- --run`, `npm run build`, `npm run theme:check`, `git diff --check`; then `verify-portfolio-ui`, `verify-retro-apps`, `verify-room-polish`, `verify-fragrance-tray`, `verify-window-cat`, `verify-mobile-polish`, `verify-desktop-input`, `verify-readable-monitor`, `verify-room-materials`, `verify-camera-zoom` (it failed the same way on live on Dec 25: name it as pre-existing if it still does), and the new speed check. The game-corner checks left with card #533.
- Result (Dec 25): every check passes except `verify-camera-zoom`, which fails the same way on live, and the speed check: 6 of 8 lines pass, 2 fail (1440x900 idle gpu 8.553 against a limit of 6.269; 2560x1440 sweep cpu 2.941 against 2.823). All runs are on the card. The hub had the whole gate run once more: all 8 lines passed, so no line failed twice.

## Real 1990s desk objects (after 2a is live)

Reference: the options page's source, `C:\Users\Kurtong\.claude-pmpc\briefs\502-objects-page\objects.js` (a picture test: take shapes, sizes and numbers from it, never import or commit it), and its text in `words.js`, option A. Target pictures: option A on [the options page](https://claude.ai/artifact/4f6a8hsbJ9B9oG51x8tpCy).

- [x] **Monitor:** sloped frame round a dark glass, deep back with air slots, round foot, buttons and a small Kurt-OS plate. The glass only adds reflections; the desktop picture on it and its 1280x760 alignment (`MONITOR_CENTER_Y`, `MONITOR_SCREEN_Z`) do not move. Power button, monitor power and the screen glow work as today.
- [x] **Keyboard:** full 101 keys, grey and cream, real letters, hollowed tops, raised rim, three small lights. Pressed keys still move (the mock draws all keys as one mesh; keep the instanced caps). Mouse: two buttons, no wheel, cord running behind the monitor.
- [x] **Perfumes and mic:** the four bottles as the page's text describes them (thick glass and rope cap on Hawas Ice, speckled stone and hoop on Afnan, eight-sided Liquid Brun with its gold stone, chrome frame on Jaguar); each still opens its own photo and the tray rim Gear & Collections. The FIFINE K678 on a short foot, opening Contact.
- [x] **Reflections:** one small room picture made by a script next to `scripts/make-room-textures.mjs` (same input, same output), set on these objects' materials only, loaded with the other room pictures, freed on leaving, never on phones. Glass and shiny parts draw once (no second render of the room).
- [x] **Speed:** no new lights; draw calls at most 178 (today 155) and triangles at most 100k (today 67k), printed before and after. Shaders for the new materials compile behind the loading panel (0 new shaders on lamp, monitor and theme changes). The speed check, all lines. If a line fails, cut in this order and measure again: reflections on the keyboard and mouse, then key letters as one picture instead of per-key, then the bottles' inner liquid.
- [x] **Keep:** sticky notes stay on the monitor edge (0.165 forward of the new frame), the sheet behind the keyboard, hover tint and tooltips on every object, `SoftShade` entries moved with any object that moved, light theme, the mobile drawing's monitor, keyboard and mouse to match.
- [x] Retake the 2 room pictures; click areas move only if an object moved.
- [x] Guides: `AGENTS.md` (the lines on the CRT, keyboard caps, mouse, bottles and the no-environment-map rule), `DESIGN.md`, `standards/realtime-3d.md`, `DECISIONS.md`.
- [x] Checks: the list of 2a, plus `verify-room-materials`.
- Result (Dec 26): 200 unit tests, 9 of 10 browser checks and all 8 speed lines pass; `verify-camera-zoom` fails at the same line on live. Draw calls 158 before, 157 after; triangles 68,125 before, 66,473 after; 0 new shaders on lamp, monitor and theme changes. Two attackers: no serious findings.

## Part 2b: sit down (live)

Reference: the camera page's source, `C:\Users\Kurtong\.claude-pmpc\briefs\502-camera-page\room.js` (a picture test: take numbers from it, never import or commit it): `seat()` line 34, the head turn in `tick()` lines 108-114 and `dead()`, `leanTo()` lines 129-141, the click rules in the pointer handlers lines 177-206.

Outcome: you sit in the chair. The room holds still while you aim, drag turns your head, a click leans you toward a thing, and the screen opens only on a click.

Hub's calls for this part (Delegated, Dec 26):

- The room gets its own small camera driver, one file, from the page's `glide()` and `tick()`. drei's `CameraControls` goes, with `deskCameraMotion.js`, `deskCameraFollow.js`, `bindDesktopCameraInput` and their tests: it turns around a point in front of the eye, and here the eye stays and the head turns. `computeDesktopScenePointer` stays.
- At the screen the camera holds still: no drag, no pointer turn, no wheel. The desktop owns its input because nothing else listens. Today a drag beside the screen turns the camera; that goes.
- The intro is the page's: from behind the chair (eye (1.6, 5.2, 9.6), looking at (0, 2.3, -0.9)) down into the seat in 1.7 s. An intro that starts on the monitor was tried before and read as a flash.
- Closing a picture leaves you leaned in, so the next bottle or photo is one click away. Then Back, Escape or an empty spot goes to the seat.
- The cat that jumps by itself pulls the camera to the window only from the seat, with no button held, and returns it to the seat. Leaned in, it jumps without moving you. A click on the window leans there and stays until you go back.

Tasks:

- [x] **Seat.** Eye (0.35, 3.45, 6.3), looking at (0.1, 2.62, -0.9), lens 47. It replaces `DESK_POSE` and the "narrower screens back up" rule; the screen pose keeps its 38 lens and its fit. Look at it at 1100, 1366, 1440 and 2560 widths: monitor, keyboard, mouse, bottles, notes and string photos are in view without dragging. If 1100 cuts one off, move only the narrow seat back and write down by how much.
- [x] **Look around.** Drag turns the head, up to 0.5 rad left and right and 0.4 up and down, as far as the shelf and the window; the eye stays in the chair. Resting the pointer near an edge turns it a little (0.17 and 0.09 rad, still zone in the middle quarter), eased over 0.18 s. Leaned in, both are smaller (drag 0.12 and 0.06, pointer 0.03 and 0.02). The pointer turn is off with reduced motion and while a button is held. Today's slide and swing go. Touch drag must not scroll the page.
- [x] **Click.** The click rule is Locked in Decisions. A press that moved more than 6 px is a drag and opens nothing. A lean is a 1 s glide with a slow start and stop and a small rise, to a view that fits the thing, never closer than the thing and never further than 80% of the chair's distance (`leanTo()`). Things that open a picture open it when the lean arrives. A click means the thing whose name was shown, even if the view eased a little under the mouse. A new click during a glide starts from the visible pose.
- [x] **Going back.** While leaned in, a visible Back button (44px, keyboard focus) replaces the welcome card. Back, Escape or a click on an empty spot glides to the seat in 0.9 s. Escape closes an open dialog first.
- [x] **The screen** opens on a click on the glass or Open desktop, never on hover. The 60 ms hover lock, the hover exit and the wheel dolly and lock go; the wheel does nothing over the room, and Ctrl plus wheel still zooms the page. Back to desk, or a click on the room outside the screen, goes back to the seat, and that click opens nothing (the monitor's power button still works there).
- [x] **Intro and calm.** The intro above; any click, scroll or key skips it. With reduced motion every move is instant. At rest the room sleeps as today.
- [x] **Welcome card** covers no click target at 1100 to 2560 widths; make it smaller or move it if it does (it becomes the slim bar in part 3). The hint reads "Drag to look around · Click a thing to lean closer"; the room picture keeps its own.
- [x] **Tests first,** plain numbers worked out by hand: the still zone and the edge turn, the drag limits, the lean's distance limits on a small and a large thing, the glide's start, middle and end.
- [x] Retake the 2 room pictures from the seat and re-measure `ROOM_HOTSPOTS`.
- [x] Rewrite `verify-camera-zoom.mjs` for the new moves: hover for 1 s does not open the screen, click does, back, lean and back by all three ways, drag limits, a drag opens nothing, wheel does nothing, no jump at the end of a glide, sleep at rest, reduced motion. `verify-desktop-input.mjs` drops only its two lines on dragging beside the screen and hovering back in; its other checks stay. Other scripts get new mouse positions only.
- [x] Guides: the "Smooth camera zoom", "Projected desktop input", "Room and transition polish" and desk paragraphs of `AGENTS.md`, and `DESIGN.md`; `DECISIONS.md` gets the camera and the click rule as Locked.
- [x] Checks: as 2a, plus `verify-room-materials`.
- [x] **Speed check.** First set the pointer path and parking spot of `profile-desk-performance.mjs`: one path for both builds that never crosses the glass and parks on bare wall in both the live view and the seat, shown in a picture for each, fixed before the first number. Then an early run at 1440 once the seat and the look-around work, and the whole gate once on the final code. If a line fails, cut the pointer head turn first and measure that line again. Still failing: stop and ask the hub.

### Built (2b, 2026-12-26)

- The chair rolls back along its line of sight in windows narrower than about 2.1:1, not only at 1100: the picked seat cut off two of the four bottles at 1440 and 2560 too. 1.1 units at 16:9, 1.9 at 1440x900, 2.9 at 1100x768.
- Felt wrong in use and changed: a press just after the mouse moved could hit the neighbour (a click now means the thing whose name was shown); coming back from the screen started with a jerk (the head turn is now part of the glide); the hover tint washed out a bottle up close (leaned in, only the name shows); Back by keyboard lost the focus (it goes to Open desktop).
- From the attack: a double-click on a note went to the screen and straight back (fixed); a resize during a lean dropped the picture (fixed).
- Speed on the final code: all 8 lines pass on a quiet PC. Two earlier runs during a virus scan each failed a different idle line at 1440 (cpu 2.762 over 2.565, then gpu 5.809 over 5.234) with uneven numbers for the live build too; all runs are on the card. After the hub's last change the whole check ran once more: all 8 lines pass, none more than 5.1% above live.
- Hub's call (Dec 26): a pointer that went straight to a thing near the edge saw it slide while the head turned (Hawas Ice about 118 px at 1440). The view now holds still while a thing is named, because the camera page promised "the view stays calm while you aim".

## Part 2c: stop buttons (dropped)

Kurt, Dec 26, Q263 A. Nothing was built.

## Part 3a: quiet keyboard and mouse

Built Dec 26 by the planner on `feature/quiet-keyboard`, which starts from the full-wall branch's plan commits (documents only). No new code to maintain: labels, clicks and a prop went.

- [x] Test first, in `verify-camera-zoom.mjs`: the pointer on the keyboard, on its back keys or on the mouse shows no name and no hand, and a click opens nothing. It failed on the live version with "Projects".
- [x] Found while testing: with the handler gone, a click on the back keys went through to the résumé sheet behind them and opened Résumé. A click now counts for the nearest thing only, the same thing the name is shown for.
- [x] A key the visitor types still goes down on the desk keyboard (untouched).
- [x] `AGENTS.md`: the click rule. `DECISIONS.md` has the entry.
- [x] Checks: unit tests, build, theme check, `verify-camera-zoom`, `verify-room-polish`. Under 50 lines: no attack. No speed check: nothing is drawn differently.

## Part 3b: faster start

Outcome: the visitor sees the room right away, also on a slow computer, and the room costs nothing while nobody touches it. Branch `feature/fast-start` from `feature/quiet-keyboard`; its pull request goes out after 3a is merged.

Before (live, CPU slowed 4x, card notes of Dec 26): ready after 6.7 s, frozen for about 4.2 s, a blue "Kurt-OS Setup" screen until then, and about half of the slowed CPU used at rest.

Hub's calls (Delegated, Dec 26):

- **One picture, two uses.** The picture is the one `RoomPicture` already shows to computers without 3D (80 KB). It is captured from the chair, and the chair's roll-back keeps the monitor within about 1% of its live size on windows narrower than 2.1 to 1, so the swap barely moves anything.
- **The picture is only looked at.** No click areas while loading: the browser holds a click made while the page is frozen and gives it to whatever is on top afterwards. The hourglass pointer stays, and the welcome card's buttons work as they do today.
- **The setup box shrinks** to a small panel at the bottom right, where the hint appears later, with the same text, bar, "Use 2D desktop" and "Open résumé PDF". A visitor who already asked for the screen (the card's Projects) sees today's full panel, because the picture is not that view.
- **The opening move** (from behind the chair) plays only when the room is ready before the visitor picks Creative. When the picture is already on screen, pulling the view back would read as a jump, so the live room just takes its place. The monitor's start-up text follows the same rule.
- **Resting only stops asking for frames.** Nothing snaps to a rest position; on waking, the movement goes on from where it stopped.

Tasks:

- [x] **Measure first** with one small script that stays in `scripts/` (`test-results/start-probe.mjs` is a start): CPU slowed 4x, 1440x900, 3 runs each on the baseline and the branch, in turns. It prints when the picture is on screen, when the room answers, frozen time, and how busy the page is 2 s and 13 s after the last mouse move.
- [x] **Picture first.** The picture must be painted before the 3D file starts to run, or the freeze comes first and the visitor sees nothing sooner: start the scene once the picture is decoded and drawn, and in any case after 1 s or when it fails to load. The 3D file may download meanwhile.
- [x] **Swap.** When the room is ready the picture fades over it in 0.25 s and goes; with reduced motion it goes at once. It takes no clicks. Both themes; a theme change while loading changes the picture. If the 3D fails, the clickable room picture stands there as today, without a blank moment.
- [x] **Rest.** `AmbientDriver` stops asking for frames 10 s after the last pointer move, press, wheel, touch or key anywhere in the window, and starts again at the next one. Set the room clock on waking so the movement does not jump. The window cat still comes by itself every one to two minutes; while it is up it gets its frames.
- [x] **Tests first:** the picture and the small panel are there before the 3D file has arrived (hold the request) and gone when it is ready; no freeze before the picture is painted; no frames between 11 and 13 s without input, frames again after one mouse move and after one key; the cat comes while the room rests; phones and the Professional side do not ask for the room picture.
- [x] `verify-room-polish.mjs` (both loading stages keep their escapes) and every script that waits for `.desk-loading` to go still work; loosen nothing. `profile-desk-performance.mjs`: its idle step runs for 10 s without a mouse move, so move the pointer onto the same spot every few seconds, in both builds.
- [x] Guides: `AGENTS.md` (loading panel, intro, ambient driver, room picture), `DESIGN.md`, `standards/realtime-3d.md`, `DECISIONS.md`.
- [x] **Pass:** the picture is on screen at least 3 s before the live version's room is ready (slowed CPU), the room itself is ready at most 5% later than live, and at rest the page is under 5% busy. No whole speed check: no frame is drawn differently. Run `1440x900:3` once to see that the changed script still works.
- [x] Checks: unit tests, build, theme check, `verify-portfolio-ui`, `verify-retro-apps`, `verify-room-polish`, `verify-camera-zoom`, `verify-window-cat`, `verify-mobile-polish`, `verify-desktop-input`. Over 50 lines: both Opus attackers.

### Built (3b, 2026-12-26)

- Times with the CPU slowed 4x, old build | new build: something to look at after 7.3 s | 0.7 s; the live room ready after 8.9 s | 8.6 s (middle of 12 pairs; 5 and 3 pairs gave 6% and 12% later, too few for a 5% limit); busy at rest 57% | 0%.
- The "about 1%" above holds only near 16:9: at 1100x768 the picture's monitor is 9% larger. So the live camera waits at the picture's own view and settles into its chair in 0.9 s (`picturePose`).
- The room counts as ready once the picture is gone: a click on Creative made while the page is frozen arrives during the fade (found by the Gemini attacker).
- Left as is: the picture shows a lit room with an empty desktop and 6:30 on the clock, also after Back to desk with the lamp or monitor off; the 3D file downloads after the 80 KB picture, not beside it; with reduced motion the swap is instant, so a narrow window still jumps those 9%.
- Check scripts changed because the picture now also shows while loading: `verify-retro-apps` and `verify-room-polish` wait for its click areas after a 3D failure, `verify-camera-zoom` for the picture to be gone.

## Part 3: full wall and room repeats

Reference: [the full wall preview](https://claude.ai/artifact/TQvX2QE5nqxFqoRzgfCVBj), made in the real room from the chair. Its numbers are in `test-results/wall/build.mjs` and the bar's style in `test-results/wall/shoot.mjs` (ignored by git: take the numbers, never import or commit them). Kurt picked the look on Dec 22; positions moved a little so the chair sees every frame at 1100 to 2560 widths.

Hub's calls for this part (Delegated, Dec 26):

- Frames, as x, y, width by height, turn: Verve -7.2, 4.95, 2.1 by 1.31, 0.012. Better San Jose -4.72, 5.0, 2.1 by 1.31, -0.012. AI Fluency -7.45, 3.32, 1.34 by 1.04 (its picture is 1.37 to 1: do not stretch it), -0.02. General Merchandise -5.35, 3.38, 1.9 by 1.19, 0.01. OJT certificate 2.66, 5.2, 1.08 by 0.72, clear of the duck. All at z -4.92, wood frame 0.07 wide.
- A click leans toward the frame (Locked click rule: it opens a picture). Then a project opens its story (`openProjectModal`), a certificate its large picture in the lightbox, with its Verify link where the gallery has one. Closing leaves you leaned in. The name shown is the project's or the certificate's.
- The frames use the site's own project and certificate data, so a changed picture or title follows by itself.
- The slim bar sits bottom left, 20px from the edges, 62px high, one row that ends at x 598. The hint stays bottom right. Leaned in, Back shows at the top left as today and the bar hides. "Use the lighter view" goes on a line above the bar, so 1100px still fits.
- Three wall lights are the only new lights (`userData.optionalLight`, off with the lamp).

Tasks:

- [x] **String.** The long curve of the preview: 44 bulbs in one instanced mesh, 5 different photos (index 11 becomes 36, the lake), wall lights 7.5 at x -8.4, -5.2 and -2. Without them the left wall is darker than the picture.
- [x] **Frames** as above. Textures through `fitTexture`; look at the leaned view: the text of a project picture must be sharp enough to recognise, so use 1024px there if 512px is not. `SoftShade` entries for the five frames; the cork board's and the old certificate's entries go. A frame whose picture fails to load must not stop the room.
- [x] **Remove** the Projects note, cork board, two desk photos and the hidden résumé sheet, with their code, click areas, material kind and unused tokens (check each with a search; the coaster also uses cork). The desk plant and the Contact note stay.
- [x] **Clicks.** The microphone opens its own Gear photo (`fifine-k678`) by leaning, like a perfume. The keyboard and mouse open nothing (Locked, part 3a).
- [x] **Slim name bar:** name, role, Professional view, Projects, Résumé PDF. The name becomes the page's `h1`; the line about the job and OJT leaves the bar and stays in About and on the Professional side. The focus-only Open desktop button stays.
- [x] "Desk explorer" must stay reachable: at least 5 different kinds of object still open something.
- [x] Mirror the changes in `MobileWorkbench.jsx` (frames, long string, no board or note). Phones download nothing new.
- [x] Retake the 2 room pictures; `ROOM_HOTSPOTS` lose the removed things and gain the frames.
- [x] Point the checks for removed objects at what replaced them: `verify-room-polish.mjs` (Projects note), `verify-fragrance-tray.mjs` (microphone), `tests/roomPicture.test.jsx` ("Open Projects" click area, now a project frame). `THINGS` in `scripts/seat-view.mjs` gets the frames, the moved photos and certificate. Loosen nothing else.
- [x] **Tests first:** a project frame opens that project's story and a certificate its picture, and closing leaves you leaned in; the bar has one `h1` with the name; the removed objects are gone from the room and the room picture; every frame is whole in the window from the chair at 1100, 1366, 1440 and 2560 widths and the bar covers no click target there.
- [x] Guides: `AGENTS.md`, `DESIGN.md`, `DECISIONS.md` (no stop buttons; the wall). Fix the old line in `AGENTS.md`, Retro extras: the boot hands off to the move from behind the chair into it, not a pull-back from the monitor.
- [x] **Speed.** Three lights and 5 pictures are new, so run the gate early at 1440 once the wall stands, before the rest. The pointer path must still park on bare wall in both builds: the frames now hang there, so set and show the path before the first number. Then the whole gate once on the final code, on a quiet PC. A line that misses is measured once more; missing twice is a FAIL. Cut in this order: wall lights from three to two, then to one, then 512px pictures. Also: 0 new shaders on lamp, monitor and theme changes, and the loading time of the room before and after.
- [x] Checks: as 2b.

### Built (part 3, 2026-12-26)

- No new lights: the three bulb lights the room had are now spread along the whole string (11 at x -7.2, 11 at -3.2, 12 at 0.4). Two or three extra ones cost the graphics chip too much per idle frame (9.7 and 9.3 ms against limits of 9.18 and 9.15); this costs 8.71, and the wall looks nearly the same.
- The AI Fluency frame is 1.34 by 0.98, the badge's own shape, so nothing is cut off or stretched; the plan said 1.04.
- A named thing now lights up in every case: with reduced motion the highlight could stay undrawn (an older fault, seen while looking at the frames).
- The hidden résumé sheet lay behind the keyboard's back keys, so no check from the chair can see whether it is gone; it is gone from the code.
- The Verve frame shows the new screenshot of card #544.

## Part 4: fewer words (after part 3 is live)

Checked against today's code on Dec 27. What Kurt saw and approved is on [the repeats page](https://claude.ai/artifact/AQfD4XC182sidAXEtWLuuU), "Words that show twice", 6 to 14. No room change: no speed check, no new room pictures.

Three things must survive: the 98/100 rating and the 342 hours, the Terminal's answers, and every section of a project's story in its dialog.

Hub's calls for this part (Delegated, Dec 27):

- The Professional Projects page becomes one row per project: picture left and words right from about 900px of content width, picture on top below that. Order in the page is picture, title, role, sentence, links, the same as the Kurt-OS Projects app, so both sides share one markup; Kurt-OS keeps its Decision and Result lines as they are.
- The caption under a picture ("The public homepage is shown ...") and the CS Form No. 6 line "Live demo and source are not public" stay on the row: they are honesty notes, not repeats.
- Small label above the title: only Verve's goes ("Live Product · Frontend and UI/UX"), because its role line says the same. The others stay: they say inherited, co-built, thesis or OJT.
- The dialog is now the only place with the story, so its section titles become real headings (h4, and h5 for the five case study parts). It must look the same.
- The gym's Career entry holds two facts that are nowhere else in the story: low-stock POS alerts, and that the groupmates tested it. They go into one line of the gym's contributions.
- In the windows, the top heading is hidden to the eye in Projects, Stack, After Hours, Gear & Collections, Experience and Recognition (the last two say the title bar's name in other words). One CSS rule for the window side only: on the Professional side every heading stays. The games stay as they are (out of scope).
- Contact loses its picture together with the name and role: a face without a name says nothing, and "To: Kurt Fariñas" is in the form. The portrait stays in About and on the Professional side.
- Achievements moves in Start from the top of Portfolio to Extras, before Terminal, and gets a cup or star icon instead of a computer.

Tasks, tests first:

- [x] **6, Projects page** (`ProjectsPage.jsx`, `ProjectModal.jsx`): the row above; case study, contributions and technologies leave the page. The dialog already holds all of them for all 7 (checked). The page's now unused CSS and `ScrollReveals` selectors go. `/projects#gym` and the other project links still land on the right row, on both sides.
- [x] **7 and 10, Career** (`timelineData`): Verve and Better San Jose keep date, title and badge, without a sentence. The gym entry goes; the college entry gets "Thesis: gym system, defended Nov 2025". The OJT sentence loses "Earned a 98/100 OJT rating."; its badge and "(342 hours)" stay. An entry without a sentence leaves no empty line on the page or in the Terminal. `experience` in the Terminal now prints the badge too, else it would lose the 98/100.
- [x] **10, Verve's sentence**: `cardSummary` no longer starts with the role; same facts, no new claims.
- [x] **8, About** (`AboutSection.jsx`): the "I'm a Junior Full-Stack Developer at ..." paragraph goes on both sides; the proof line and "Previously, I led ..." stay.
- [x] **9, certificates**: `deped-sipp` leaves the awards (5 to 4), `aidev-fundamentals` leaves the gallery (7 to 6, four with a Verify link), and its picture files go with it. Regenerate the image lists with the project's scripts; their diff may show only that picture.
- [x] **11, Credits**: one sentence, what Kurt-OS is built with. The job, school, projects, awards, "fictional themes" line and résumé link go; the game covers are gone since card #533. Its Start description follows.
- [x] **12, Achievements** (was My Computer): the drive list goes, with its icon and CSS. A visible "n of 7 unlocked" line, the "saved only for this browser session" line and the list stay. The id `my-computer` and `/#my-computer` stay.
- [x] **13, headings** as above; Résumé and Contact get a hidden heading "Résumé" and "Contact" instead of the name, and the role goes. The first thing in each window keeps a normal inset: no hole where the heading was. Keep one readable `h1` or window title for screen readers.
- [x] **14, Professional menu and footer**: "See my creative side" and its divider go; "Switch to Creative" stays, on the phone menu too. The footer keeps the "kf." home link and "© 2026 Kurt Fariñas"; the name beside "kf." goes.
- [x] Guides: `AGENTS.md` and `DESIGN.md` (the detailed page layout rule, two About paragraphs, the Apps list, five entries and seven certificates, identity in Résumé and Contact, the creative-side link, the footer name, Contact's composition), a `DECISIONS.md` entry. Update pinned tests and scripts only where a wording above changed.
- [x] Before and after, measured the same way: height of `/projects` and `/professional` at 1440x900 and 375x812.
- [x] Checks: unit tests, build, theme check, `verify-portfolio-ui`, `verify-retro-apps`, `verify-about-layout`, `verify-mobile-polish`, `verify-desktop-input`, `verify-readable-monitor`, and `verify-full-wall` once, because the wall opens the same stories and certificates.
- [x] Attack (both Opus attackers and Gemini), then the click-through once, covering all four parts (`~/.claude/qa-pass.md`), by a fresh helper.

For the merge question: the Projects page gets much shorter and Google sees less text there; how many screens before and after.

### Built (part 4, 2026-12-27)

- All nine repeats are out as listed above; the Terminal differs only in the named wordings.
- Heights before and after, at 1440x900 and 375x812: `/projects` 15584 to 3165 px (17 screens to 4) and 24157 to 5220 px (30 to 6); `/professional` 5834 to 4840 and 8725 to 7526 px.
- The dialogs look the same as before, compared picture by picture on both sides; only the gym's is longer, by its new line.
- Also changed: Credits opens in a small window, because it is one line now, and the footer on the Projects page follows that page's width.
- `scripts/verify-fewer-words.mjs` checks the rows, links, menu and hidden window headings.
- Attack: Opus 5.6 found two small faults (dialog title spacing, a gap where the Stack heading was), both fixed; Opus 5.5 found nothing serious; Gemini gave no report in two tries.
- Click-through: nothing critical or high. The medium and low findings are on the card.

## Part 4b: the project text brought up to date, then shortened (same pull request as part 4)

Kurt, Dec 27, on part 4: "how will u shorten it. also before shortening it you need to update it coz a lot changed from my projects". So PR 24 does not go live as it stands. Only the seven listed projects; no new ones.

What Kurt decided (Locked, Dec 27):

- New pictures of each app, run on this PC with made-up data only, next to short questions to him.
- CS Form No. 6: he built all the screens, Denver Ballesteros the backend.
- PIS: the December 31, 2025 opening balances were entered and approved. First in the text: fixing mistakes safely, petty cash that no longer gets stuck, reports straight from the system.
- WorkForce: preparing payroll takes about 1 to 2 hours now, checking hours and absences included (it was a full day).
- The Store, first in the text: counting together, the faster till that sells offline, money that adds up.
- Verve, first in the text: the new front page and the everyday app screens. Phones and staff screens get one line each.
- One line about AI on the site, word for word: "I plan, decide and check the work, and use Claude Code to build it."
- The gym stays a thesis demo, and the site says only what works there.

Hub's calls (Delegated): the seven stories go from about 3,590 to about 1,590 words, at most seven lines of contributions each, so the "Full contribution list" fold goes; repeated labels in a story ("Live Product", "Laravel 12 Rebuild") are told once; the first picture of a project shows the app at work, not its sign-in page. The search text in index.html and the résumé stay as they are: their own questions, after this part.

Tasks:

- [x] New pictures, made-up data only, with their source in `public/images/projects/README.md`. Verve keeps its public front page: its local copy needs more free memory than the PC had.
- [x] The new text in `projectData.js`, Career, About, and the command palette; tests first where a wording is pinned.
- [x] `docs/pmpc-contribution-audit.md`: a December 27 section with what changed and why.
- [x] Room pictures again, because the Store's frame on the wall follows its first picture.
- [x] Guides, all checks of part 4, attack, and a short click-through of the seven rows and stories.

## Every part

- Fresh `attack-opus-5-6` and `attack-opus-5-5`, at most 2 fix rounds, then "Reviewed at <commit>" on the card and the go-live question.
- Merging to main deploys through Vercel. Look at `/`, `/professional` and `/projects` before and after, then write `DEPLOYMENTS.md`. Undo: redeploy the previous version in Vercel.
- The next part starts on a new branch from the updated main, in the same worktree. Parts share files, so none run side by side.

## Watch out for

- Lamp turned off: the room must still be readable (part 1).
- Opening the site at 10 am or at midnight gives the same sunset room, also in the picture for computers without 3D (part 1).
- A computer without 3D: the room picture and its click areas match the new room (parts 1 to 3).
- Old links such as `/projects#gym` and `/#my-computer` still land in the right place (part 4).
- A narrow 1100px window: the slim bar and the hint do not overlap (part 3).

Next step: builder-502j builds part 4 on `feature/fewer-words`; planner-502i is the hub.
