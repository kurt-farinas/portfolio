# Card #502: look C for the 3D desk, without the repeats

## For your approval

- **You get** the look C room you picked, with repeats 1 to 17 gone. Pictures: [the three looks](https://claude.ai/artifact/W4C2e8HU7eu4p6bDCJy9P2), [the repeats](https://claude.ai/artifact/AQfD4XC182sidAXEtWLuuU).
- **Part 1, warm light:** live since Dec 25.
- **Real materials:** live since Dec 25.
- **Part 2, new desktop:** the deep sea with a whale as the screen picture (your pick, Dec 22), 8 big icons, closer camera. The other apps move to Start, and About no longer opens by itself.
- **Part 3, full wall:** one long string of bulbs, frames with your real projects and certificates, slim name bar. Room repeats go (1 to 5, 15 to 17). The slim bar drops the line about your job and OJT rating; both stay in About and on the Professional side.
- **Part 4, fewer words:** repeats 6 to 14 go. This is the part people on phones will notice; before it, only the small desk drawing on phones changes a little.
- **Always sunset (your Dec 22 change):** the room no longer follows the clock. Everyone sees the sunset window and the warm lights, at any hour. Light mode keeps its cream wall and gets the same sunset. You see both before part 1 goes live.
- **Not included:** sounds, games, phone layout, the résumé file. Nothing is copied from the reel.
- **Size and time:** medium, about 1 hour of my work per part (rough), plus waiting for your yes.
- **Risks:** more lights can slow old computers. I have not measured this yet; part 1 does not go live if it fails the speed check. Google will also see less text on your Projects page.
- **Done when** all 5 parts are live. No saved data changes, and each part can be undone.
- **Your yes covers** building, saving to GitHub and opening a pull request per part. I ask again before each part goes live.

## Handoff

- Hub: planner-502d, from planner-502c. Your end-of-turn report reaches it.
- Builder: Claude Opus 5.6 at effort medium (Kurt, Dec 22 and 24). `builder-502c` builds Real materials. Not Gemini, because the risk is 3D speed, which needs measuring and not only a good look.
- Card: #502
- Kurt's words: "so if my new updated workflow is here, then i wanna try it." / "it's like my portfolio but theirs looks better" / "look C, but remove redundancy" / "but how about the contents and the environment redundancy?" / then yes to 1 to 5 and 6 to 17, and yes to this plan "but change the wallpaper" / then "make the environment just sunset i like the vibe. and make a wallapper that matches it". For Real materials he picked A: "Real materials only (wood grain, plaster wall, real-looking plant, soft shade)".
- Report: end your turn after each part with the phase report (at most 400 characters).
- Ask the hub on hard calls. Never use EnterWorktree or switch folders. Whole suites and browser scripts go through `heavy.ps1 "#502 <what>" <command>`, in the background.
- This plan is `planning/creative-look-roadmap.md` in the worktree `.claude/worktrees/creative-look`. Each part has its own branch from the updated main; part 2 is `feature/new-desktop`, whose first commit is the deploy log of Real materials. Commit the plan with the part.

## Status, goal, scope

- Status: approved by Kurt, Dec 22 (Q948 A). Part 1 (PR #10) and Real materials (PR #11) are live since Dec 25. Next: part 2, then 3 and 4. Parts 3 and 4 are firm on what, provisional on exact positions.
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
- Open: the camera. Kurt has not picked yet on [the camera page](https://claude.ai/artifact/RAFWEHzBZm95vShdUHcyK7) (sit down, stops, walk in, or keep). It replaces the `deskPose` line of part 2.
- Open: the speed test. Its limits are finer than its own noise: the live room against itself failed 4 of 6 lines on Dec 25. Agree on a steadier measure, with its limits, before measuring part 2.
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

## Part 2: new desktop (after Real materials is live)

- [ ] The deep sea as a committed 1280x760 PNG, copied from `C:\Users\Kurtong\.claude-pmpc\briefs\502-wall-a.png`, already crisp (`502-draw-walls.mjs` there made it). `theme:check` rejects `pixelated` in CSS. Wallpaper setting: Deep sea (default), Teal, Blue, Plum.
- [ ] The screen glow stays `#8fd0c4`, the value of part 1; it matches the sea.
- [ ] Launcher shows 8 icons on every screen (phones hide it and use Start): Projects, Résumé, About, Contact, Experience, Recognition, After Hours, Terminal. Start still lists all 16.
- [ ] No window opens first on `/` for the 3D and room-picture desktop, and the "Choose an app" panel goes there. Phones and `/#about` still open About.
- [ ] `deskPose(aspect)` from the test. Re-measure `ROOM_HOTSPOTS`, retake the 2 room pictures, and check the welcome card does not cover the shelf.
- [ ] Update icon counts (16 to 8), click positions, and the checks that expect About to be open (`verify-portfolio-ui.mjs:175`, `verify-retro-apps.mjs:89`, `verify-room-polish.mjs:120`), without loosening any check. Add `verify-camera-zoom`, `verify-desktop-input` and `verify-readable-monitor`. Same speed gate.

## Part 3: full wall and room repeats (after part 2 is live)

- [ ] One long string replaces the short one: 44 bulbs in one instanced mesh, 5 different photos (index 11 becomes 36, the lake). Three wall lights from the test go with it (7.5, at x -8.4, -5.2 and -2) and switch with the lamp; without them the left wall is darker than the picture.
- [ ] Frames: Verve, Better San Jose, General Merchandise, AI Fluency, and the real OJT certificate where the drawn one hung. Shrink textures with `fitTexture`.
- [ ] Remove the Projects note, cork board, two desk photos and hidden résumé sheet, with their code, click areas and unused tokens. The desk plant stays.
- [ ] Keyboard, mouse and microphone open their own Gear photos (`mchose-ace60`, `attack-shark-x6`, `fifine-k678`).
- [ ] Slim name bar: name, role, Professional view, Projects, Résumé PDF. The name becomes the page's `h1`. "Use the lighter view" must still fit at 1100px.
- [ ] "Desk explorer" must stay reachable: 5 different kinds of object still open something. Mirror removed objects in `MobileWorkbench.jsx`. Same checks and speed gate.
- [ ] Point the checks for removed objects at what replaced them: `verify-room-polish.mjs:92` (Projects note), `verify-fragrance-tray.mjs:70` (microphone), `tests/roomPicture.test.jsx:55` ("Open Projects" click area, now a project frame).

## Part 4: fewer words (after part 3 is live)

- [ ] 6: Professional Projects shows picture, title, role and status, one line, links. The story stays in "View project"; first check that the dialog holds every section the page loses.
- [ ] 7 and 10: Verve and Better San Jose get one line each. The gym moves under the college entry as "Thesis: gym system, defended Nov 2025". "98/100 OJT rating" stays as the label and 342 hours stays; the Terminal must still print both.
- [ ] 8: the first About paragraph goes; the proof line and the DepEd and gym line stay.
- [ ] 9: the OJT entry leaves the awards list (5 to 4) and the single AI course leaves the gallery (7 to 6).
- [ ] 11: Credits keeps only what the site is built with and the cover sources.
- [ ] 12: My Computer becomes Achievements. The id and `#my-computer` link stay.
- [ ] 13: window headings that repeat the title bar stay for screen readers only; name and role leave Contact and Résumé.
- [ ] 14: "See my creative side" and the second footer name go. "Switch to Creative" stays.
- [ ] Replace the old "detailed page layout" rule in `AGENTS.md` and `DESIGN.md`. Update pinned tests only where the wording above changed.
- [ ] Click-through once here, covering all four parts (`~/.claude/qa-pass.md`).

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

Next step: part 2, once card #533 is live and Kurt has picked a camera.
