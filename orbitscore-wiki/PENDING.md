# Orbit Score wiki — pending changes

Changes made to Orbit Score that the wiki (`index.html`) does not cover yet.
Written from the development conversation; the wiki is edited in another conversation.
Add new items under **Pending** with a date. The wiki conversation moves them to **Done** once they are in the wiki (EN and KO).

## Pending

(nothing)

## Addresses (from 2026-12-01)

- Home: iverkim.com/orbitscore/ (source folder `orbitscore-home/`)
- Tutorials: iverkim.com/orbitscore/tutorials/ (source `orbitscore-tutorial/`)
- Wiki: iverkim.com/orbitscore/wiki/ (source `orbitscore-wiki/`)
- The old /orbitscore-wiki/ and /orbitscore-tutorial/ forward to the new ones (build-c.js). Tutorial edits are now made in the wiki chat.

## Screenshot and video theme (from 2026-12-01)

- Every screenshot (home, overview, wiki, tutorials) in BOTH themes: name.jpg = BLACK, name-light.jpg = WHITE (VIEW → THEME).
  The page shows the one that matches its own light/dark mode; until a -light file exists, the BLACK one is shown.
- Tutorial videos: WHITE theme only; markings (cursor rings, borders) in the tutorial green #16A34A

## Pending (screenshots only)

- **Spatial Object device** (FIG. 8.1, `media/dev-object.jpg`): new layout, the POSITION / CENTER OF THE MOTION label, the "now" readout, "Orbit Score · © 2026 Iver Kim".

## Done

- 2026-12-03 · The new logo is now in the software too: Orbit Score sidebar, Orbit Link In / Out, and a small grey logo beside the version on Spatial Object, Spatial Master and Spatial Renderer. **Screenshots:** every device picture and every Orbit Score / Orbit Link picture.
- 2026-12-03 · **New logo (drawn by the user).** Source files in the project folder: `logos/orbs_LOGO.ai`, `orbs_LOGO_b.png` (black), `orbs_LOGO_w.png` (white), 8000x4500; ready-made 2080x992 copies `logos/orbs-logo-black-2080.png` / `orbs-logo-white-2080.png`. Replace the wiki logo (media/orbs-logo.png and any favicon / header use) and retake every screenshot that shows the logo once the software has it.
- 2026-12-03 · **LOG tab has a new section ABLETON LIVE** above OSC OUT: "Ableton computer" = the address Orbit Score sends to Ableton Live at (127.0.0.1 = this computer; double-click to type the Live computer's IP). So the LOG tab now holds both addresses: ABLETON LIVE (to Live) and OSC OUT (positions to other software / Orbit Link). Update the two-computers steps: the Orbit Score side is set here, no longer only in the component's OSC page. **Screenshot:** LOG tab.
- 2026-12-01 · **Official name: Studio IVER.** On screen: "Orbit Score by Studio IVER" beside the logo, footer "© 2026 Studio IVER", About > Author / Copyright; devices: "Orbit Score · © 2026 Studio IVER"; Orbit Link: "Orbit Score by Studio IVER". Person credit stays "Designed and developed by Iver Kim (Studio IVER)". Wiki footer / credits to match (license texts follow from the licence conversation). **Screenshots:** everything showing the logo line or the footer.
- 2026-12-01 · New LOG warning: "SPATIAL OBJECT: every object reports position 0 0 0 -> its scripts did not load (after Collect All and Save?)" - shown when all objects sit at 0 0 0 for 5 s. Goes with the Collect All and Save note below.
- 2026-12-01 · **Troubleshooting / performance (from the Seongsuyul rehearsal set-up):** (1) Live's *Collect All and Save* copies only the .amxd files, not the scripts and HRTF files beside them: a Spatial Object then sends its position as 0, 0, 0 with no error. Use the frozen devices of the release (Freeze keeps everything inside the .amxd), or keep using the devices from the OrbitScore M4L folder. (2) On one Mac, TouchDesigner at 60 fps next to Live can make Live's sound crackle (seen with buffer 512): run TouchDesigner at 30 fps during a show.
- 2026-12-01 · **Final editions (replaces the earlier "Editions (decided)" entry):** the meetup build is **Orbit Score 0.9 beta**: headphones + speakers up to **6**, no Orbit Link, full editor, license LICENSE_FREE.txt (non-commercial). From 1.0: "Orbit Score Free" (speakers 4, to be confirmed) and "Orbit Score" (64 speakers + Orbit Link). Over the cap the SPEAKERS tab says "This version plays up to 6 speakers. 64 speakers come with the full Orbit Score." and the Spatial Renderer refuses a larger layout. In the beta, LOG's OSC OUT and the ORBIT LINK button are replaced by "Orbit Link comes with the full Orbit Score (1.0)."
- 2026-12-01 · **Automation, now built:** a setting Live's automation is playing shows its slider in **pale yellow** in the editor; editing it in Orbit Score takes over (Live should show Re-Enable Automation; still to be confirmed in Live). Replace the "do not edit an automated value" note with this. **Screenshot:** a pale yellow slider (e.g. RATE automated).
- 2026-12-01 · Orbit Link In / Out credit line now reads "Orbit Score by studio IVER" (About > Author: studio IVER; copyright stays Iver Kim).
- 2026-12-01 · **"Not routed" OUT tracks (answer to the wiki conversation):** on a computer whose Live offers only 2 outputs (this MacBook), OUT 3/4 and up cannot reach an output, so the check listed speakers 3 5 7 as "not routed". That was not a routing bug: the fix is Live Settings > Audio > Output Config (or an interface with more outputs). The editor now shows only the LIVE OUTPUTS warning in that case. Troubleshooting line: "OUT 3/4 and up not routed: Live has too few outputs enabled - turn them on in Output Config."
- 2026-12-01 · **Automation in Live (new section, EN and KO; checked in the device files):**
  - Automatable on **Spatial Object**: Azimuth, Elevation, Distance (the centre while a pattern runs); Motion, Rate, Size, Bars, Path Mode, Closed, Attractor, Chaos Shape, Speed; Shape, Length, Depth, Height, Rotate, Tilt, Rot X, Facing; Rotate Mod, Tilt Mod, Rot X Mod, Mod Range, Mod Rate; Spread, Room Send, Air, Doppler, Send, Render.
  - Automatable on **Spatial Master**: Mode, Scene, Morph A, Morph B, Morph (0-100 %), Quantize, Port.
  - Not automatable: PATH points, modulators (LFO), groups (stored as data in the device); TouchDesigner-only settings (room, speaker layout, the editor's morph pad, TD host).
  - Shown in Orbit Score: Spatial Object values follow in the editor sliders, canvas and 3D view; a Scene change shows as the active scene; Master's Morph moves the objects (the dial value itself is not shown; the editor's morph pad is a separate TouchDesigner feature).
  - Note for now: do not edit an automated value in Orbit Score; Live will most likely switch that parameter's automation off (Re-Enable Automation lights up). Planned after 6 Dec: automated values tinted pale yellow in the editor, and editing one there releases its automation in Live on purpose.
- 2026-12-01 · **Editions (decided):** "Orbit Score Free" and "Orbit Score", from **0.9 beta** (meetup build: Orbit Score Free 0.9 beta). Free = Spatial Object + Spatial Master + the editor .tox, headphones only, license LICENSE_FREE.txt (free, non-commercial); no Spatial Renderer, Spatial Output, Orbit Link In / Out or examples. Orbit Score = everything, LICENSE.txt. Both include THIRD_PARTY_NOTICES.txt. In Free the SPEAKERS tab and LOG's OSC OUT show "Speaker output and Orbit Link are in the full Orbit Score." The wiki needs an editions table and should mark the speaker and Orbit Link sections as Orbit Score only. **Screenshot:** Free SPEAKERS tab (in the project folder: Claude outputs/free_speakers_tab.jpg).
- 2026-12-01 · **SPIRAL is now a cylinder round the listener** (user's choice): it circles the listener at the centre's horizontal distance and rises SIZE (ring units; 0.5 = half the ring radius) above the centre's height and sinks back over five turns. Moving the centre up or down moves the same shape; seen from the top it is one circle. **Correction for wiki and tutorial:** CIRCLE and SPIRAL circle the **listener**, not the object's position; the position (AZ · EL · DIST or X · Y · Z) sets where it starts, at what height and how far. Replace "CIRCLE: it circles its position" / "위치를 중심으로 돕니다" and "X · Y · Z moves the center" accordingly (e.g. "CIRCLE: it circles you, at its distance and height"). FIG 8 and PING swing around the position's direction. **Screenshot:** pattern pictures with SPIRAL.
- 2026-12-01 · **PLANE and modulators:** on a PLANE a modulator on BOX Y (height) does not act; it is kept and works again when the object is a BOX. Going back from PLANE to BOX restores the box's previous height (before: always 0.6). Worth a line in the modulators section, next to the XYZ / AED note. (Cause of the "1 Pad still a thin box" report: its BOX Y modulator.)
- 2026-12-01 · 3D view: a PLANE is drawn as a flat sheet with its outline lying in the sheet (no thickness), so it no longer reads as a thin box. **Screenshot:** any 3D-view picture with a plane.
- 2026-12-01 · 3D view: the camera can now back off as far as the room needs. Camera Distance's range grows with the room (wheel zoom up to about 1.25 x the distance at which the whole room fits; the slider up to about 1.1 x; without a big room it stays 130 / 66). A CATHEDRAL (25 m) fits at about 132. RESET VIEW in a room larger than 12 m goes to the distance that shows the whole room.
- 2026-12-01 · Object Editor: the selected object's route is drawn a little stronger (motion figure in larger dots in its full colour, PATH line 2 px, CHAOS trail denser). No text change needed; editor screenshots look slightly different.
- 2026-12-01 · Wiki address in the software is now https://iverkim.com/orbitscore/wiki/ (TouchDesigner footer, Orbit Score and Orbit Link About > Website, LICENSE, README). Link names stay **Orbit Link In / Out** (files OrbitLink_In.tox / OrbitLink_Out.tox), the user's decision. **Screenshot:** the footer text changed (same length).
- 2026-12-01 · **Live and Orbit Score on two computers (new; replaces the same-computer rule of the two-computers answer):** Spatial Master has a **host** field next to its port ("OSC -> TD   port · host", default 127.0.0.1): type the Orbit Score computer's IP and press Enter; saved with the Live set and passed to every Spatial Object and Renderer. Orbit Score: **OSC page > Live computer (host)** (default 127.0.0.1) = the Live computer's IP. Ports unchanged (Live -> Orbit Score 9001, Orbit Score -> Spatial Master 9002). Same network; allow TouchDesigner and Live in the macOS firewall prompt. So a three-computer set-up is possible: Live / Orbit Score / visuals. **Screenshots needed:** Spatial Master with the host field; Orbit Score OSC page with Live computer (host).
- 2026-12-01 · About page of Orbit Score now has a **Credits** row (MIT KEMAR HRTF).
- 2026-12-01 · **Spatial Output removed** (old device, it no longer carried sound; Spatial Renderer + OUT tracks do its job). Remove it from device lists and text. **Screenshot needed:** the Live browser picture of the OrbitScore M4L folder (it still shows Spatial Output) — retake with three devices: Spatial Master, Spatial Object, Spatial Renderer.
- 2026-12-01 · Two notes for setup / troubleshooting (EN and KO): (1) keep the track **Pan** in the centre: Live applies it after the devices, so it shifts the binaural image and changes the level in speaker mode; (2) sends to your own return tracks are not placed in space; to place a return (e.g. a reverb) put a Spatial Object on the return track too. No warning in the device (user's decision).
- 2026-12-01 · **Two computers (answers, checked in the files):** (1) Live and the Orbit Score TouchDesigner project must be on the **same computer**: the devices send to a fixed 127.0.0.1:9001 (Spatial Object, Spatial Master, Spatial Renderer) and there is no setting to change it. "Live and TouchDesigner on the same computer" is right. (2) OrbitLink_Out **does** have the address setting: Orbit Out page → **Orbit Score Host** (default 127.0.0.1) and **Orbit Score Set Port** (9011). On the visual computer set Host = the audio computer's IP, port 9011, Send Enable on; this replaces sending /orbit/set/n/pos by hand (keep that as the option for other software). Its README says the same ("Host = the Orbit Score computer (127.0.0.1 if same machine), Port = its OSC Set In Port (9011)"). Worth one line: on macOS, allow TouchDesigner in the firewall prompt on both computers, and both must be on the same network.
- 2026-12-01 · Trademark line and HRTF credit in the wiki footer (EN and KO), and on the home page footer. No mention of SPAT Revolution, 4DSOUND or WFSCollider in the wiki; "Orbit Score" written in full.
- 2026-12-01 · Wiki trimmed to reference: step-by-step text moved to the tutorial; each section links its tutorial posts ("Step by step →"). Removed: 3D-view how-to (01.2), motion/group how-to prose, the morph pad paragraphs (now a table), the Orbit Link examples with FIG. 6.1–6.3, and the pictures ui-group, ui-editor-set, ui-speakerout, ui-space, ui-transition, ui-palette. New pictures from the 2x set: ui-editor (2.1), ui-scenes (5.1), ui-3d (7.1), ui-live (7.2). SPACE tab, SCENES tab, Orbit Link viewer and new-logo items are closed by this.
- 2026-11-30 · `steered` renamed to `orblink_out` (06 OSC sent table, and the Position row of the OrbitLink_In channel table).
- 2026-11-30 · Read channels by name (06, after the OrbitLink_In channel table).
- 2026-11-30 · OrbitLink_In parameters: Select Objects, Max Objects 1–16, Help (06, new table).
- 2026-11-28 · Component parameter pages (About / OSC / File): not described in the wiki, by the user's decision.
- 2026-11-28 · Project folder (01.3 Saving).
- 2026-11-28 · Morph pad: always shown, greyed while OFF, the note under MORPH PAD, edits switch it off ("turned off: you edited an object"), the editor notice with TURN PAD OFF (02 and 05).
- 2026-11-28 · Modulator drop fix: no wiki change needed.
- 2026-11-28 · Spatial Object: POSITION / CENTER OF THE MOTION / PATH label and the "now" readout (08). Layout and credit: screenshot only.
- 2026-11-28 · Orbit Link: shape 3 = plane, /size, /rot, /vel, /mute, /active, /motion, /room, /morph sent; /set/n/mute, /set/morph, /set/room/<key>, rx rxmod bd bh received; OrbitLink_In channels per Out toggle; new viewer and scroll; About page with Open Wiki (06).
- 2026-11-28 · Orbit Link: /orbit/set/group/<g>/pos steers a group's centre (06, received table). Marked in the wiki as needing the Spatial Object script of 28 Nov or later.
- 2026-11-28 · Orbit Link: "Using In and Out together" (06, before Examples), one owner per value, with a neutral example.
- 2026-11-28 · Orbit Link: "moved by Orbit Score / Orbit Link" rows, /orbit/n/steered, Out row labels, loop guard (replaces the feedback-loop note).
- 2026-11-28 · Device table: Box Y = height (Y, up), Box Z = depth (Z, front–back); a plane uses Length and Box Z. Motion numbers 0–7 confirmed.
- 2026-11-28 · Orbit In viewer wording: "position: Orbit Score / position: Orbit Out" (06).
- 2026-11-28 · Rotation dials confirmed: Rot X = RX, Rotate = RY, Tilt = RZ; the device table now lists them in the device's order (08).

- 2026-12-01 · Accent colour (--drop) per page since 13:37: Overview violet #7B61FF, Tutorials green #16A34A, Wiki and home blue #2F6BFF, Download red #E5484D; text on it is white. Video markings (cursor rings, borders) use the tutorial green. Orange in screenshots is the apps' own UI, not markings.

- 2026-12-01 · Wiki and tutorial 16: "Several computers" (Live / Orbit Score / visuals) with Spatial Master host, OSC page Live computer (host), OSC OUT and OrbitLink_Out; Spatial Master host line in 08; developer section no longer says 127.0.0.1 only. **Bug (confirmed 13:22):** see the next item. An empty or missing host should fall back to 127.0.0.1.
- 2026-12-01 13:22 · **BUG, Spatial Master host field (blocks all Live → Orbit Score data):** `textedit` outlet 0 sends `text <typed>`; `route bang` passes the whole `text 127.0.0.1` on to `pattr tdhost`, so the host becomes "text 127.0.0.1" (typing 127.0.0.1 + Enter shows `text 127.0.0.1` in the field; an empty Enter leaves `text`). In a set saved before the field existed, `pattr` restores an empty host, so nothing is sent from the start. Fix: `route bang text` (bang → 127.0.0.1, text → its value), and treat an empty or missing value as 127.0.0.1 at load. After the fix, retype 127.0.0.1 in test NOV 2026_windows (it now holds "text"). Spatial Objects / Renderer get the host through `s spat_host`, so they are affected too.
- 2026-12-01 13:40 · Retaken in both themes (name.jpg BLACK, name-light.jpg WHITE): ui-3d, ui-editor, ui-scenes, ui-live, in the wiki and the tutorial media. Pages switch with the system light/dark mode at once.
- 2026-12-01 13:55 · Tutorial Orbit Score pictures retaken in both themes: c-canvas, c-morph, c-motion, c-path, c-pathset, c-pos, c-scenes, c-shape, c-shapebox, c-sound, c-timeline, ui-group, ui-path, ui-space, ui-speakerout, ui-transition (and ui-3d, ui-editor, ui-scenes, ui-live). Live and TouchDesigner-network pictures stay one version.
- 2026-12-01 13:50 · HRTF credit and trademark lines now only on the Overview page footer (removed from home, download, wiki, tutorials) at the user's request.

- 2026-12-04 21:30 · Orbit Score screen changes (working file is now `Dec 2026.toe`): footer shows `iverkim.com/orbitscore · © 2026 Studio IVER` and opens https://iverkim.com/orbitscore/ (not /wiki). LOG tab: one section **CONNECTIONS** with rows `Ableton Live [address]`, `OSC out (ON) [address] [9010] [60/s]` + status line `sending N objects · /orbit/n/pos x y z`, `OSC in  port 9011 · /orbit/set/n/… · nothing yet / receiving / last Ns ago`; the log box fills the rest. The old "ABLETON LIVE" / "OSC OUT" sections and hint lines are gone. With no objects the 3D view shows no name tag. Timeline cells are square (bars after the song end are light grey). Component names: `OrbitScore_beta_v0_9` / `OrbitScore_full_v0_9`. **Screenshots to retake:** LOG tab (both themes), any picture showing the footer, the timeline strip.
- 2026-12-04 22:40 · **0.9 beta limits (final, from the licence conversation).** Beta: 3 objects (the 4th Spatial Object and up play straight through, the device shows "베타는 오브젝트 3개까지"), 6 speakers, motions Static / Circle / Figure 8 / Path only (Random, Ping-Pong, Spiral, Chaos locked), modulators locked (Rotate / Tilt / Rot X Mod and the LFOs on settings), room = reverb on/off and the presets only, AIR locked, 3 scenes, morph pad locked. Free in the beta: shapes, Doppler, groups, timeline, AUTO SCENE, **Orbit Link In / Out (now in the beta package, with `example/Orbit Link example.tox`)**. Locked controls are greyed in the editor and on the devices and show "1.0 정품에서 지원" (a dark note at the bottom left of the 3D view; on the devices in the credit line and Live's Info View). No Spatial Output device (retired). The beta README opens with the new limits sentence and has a beta / 1.0 table. **Wiki to update:** download page (what is in the beta, the table), any text saying the beta has no Orbit Link, the device pages (locked items). **Screenshots needed:** SPACE tab and SCENES tab of the beta (greyed), the Object Editor of the beta with the motion list and the note, the Spatial Object device of the beta. Not yet tested in Live itself.
- 2026-12-04 22:50 · **0.9 beta package layout** (zip `Orbit Score 0.9 beta.zip`): `OrbitScore M4L 0.9 beta/` (the three devices, frozen; scripts, HRTF and logo in its `support/` subfolder; the folder to add with Places → Add Folder… — the tutorial says `OrbitScore M4L`, update it), `OrbitScore TD/` (`Orbit Score 0.9 beta.tox` — the component shows as `OrbitScore_beta_v0_9` — `OrbitLink_In.tox`, `OrbitLink_Out.tox`, `example/Orbit Link example.tox`), `LICENSE_FREE.txt`, `THIRD_PARTY_NOTICES.txt`, `README.md`. **Tutorial / wiki / download to update:** the package contents table still says `OrbitScore.tox` (now `OrbitScore TD/Orbit Score 0.9 beta.tox`); FIG. 2.2 and its alt text still list Spatial Output (retired). Lock notes on the devices and the editor are in English ("… · in the full version (1.0)", "MOD: locked in beta").
- 2026-12-04 23:20 · Beta now **4 speakers** (not 6): layouts over 4 are greyed in the SPEAKERS list, Custom / + New custom locked, a new beta opens on Quad. **AUTO SCENE is off in a new set** (both editions; a saved set keeps its own). **Motion shapes keep their shape when the centre moves** (Figure 8, Circle, Random now move up / down by height, like the Spiral): wiki text on Figure 8 "±35° of elevation" → "up and down by 0.7 × SIZE × distance"; Circle: the ring stays at the centre's height, SIZE changes only its radius. **Screenshots to retake:** SPEAKERS list of the beta, Object Editor motion previews (Circle, Figure 8).
- 2026-12-04 23:45 · **Late additions (editor and devices), supersede the motion notes above where they differ:**
  - Object Editor > MOTION: new row **Around  LISTENER | OBJECT  RESET**. LISTENER (default, as before): the pattern runs round the listener; its radius is the Distance (raising the centre does not shrink it). OBJECT: the pattern is drawn round the object's own position and moves with it; SIZE alone sets its size (Circle / Spiral radius 0.3 + 1.4 × SIZE, Figure 8 / Ping-Pong ±2 × SIZE sideways, Random ±1.2 × SIZE sideways and ±0.45 × SIZE up / down). Saved in the Live set. RESET: RATE, SIZE, Around (and the Chaos shape) back to their start values; the pattern stays.
  - Object Editor > SOUND: **RESET** at the bottom (Spread, Room, Speed FX, Air, Doppler, Air amount, Far thin, Near bass, Doppler x back to their start values).
  - UNDO / REDO / RESET are small square boxes (like COPY ALL in LOG).
  - Beta: **scene EXPORT / IMPORT locked** (greyed, "SCENE EXPORT / IMPORT · in the full version (1.0)"); scenes stay in the Live set as before.
  - **Orbit Link (OSC out) is off** when Orbit Score is first dropped in.
  - Deleting a scene while Live plays: "Stop Live first to delete a scene" (its locator can only be removed while stopped).
  - Spatial Object warns when its HRTF files are missing: device line "HRTF not found: keep the support folder next to the devices", LOG > WARNINGS.
  - **Screenshots needed:** Object Editor MOTION (the Around row) and SOUND (RESET), the editor list column (UNDO / REDO), SCENES tab of the beta (EXPORT / IMPORT greyed).

## 2026-12-05 · Orbit Link file names
- The Orbit Link files now carry the version, like the editor: **OrbitLink_In 0.9 beta.tox** / **OrbitLink_Out 0.9 beta.tox** (both packages, in `OrbitScore TD 0.9 beta/`). Update every place in the wiki, tutorial and download page that says `OrbitLink_In.tox` / `OrbitLink_Out.tox`.
- Dropped into TouchDesigner the editor shows as `OrbitScore_beta_v0_9`. Its OSC page (Live ports, host, timeout, Orbit Link, remote control) works the same as before.

## 2026-12-05 · Live computer (host) now chooses which Live drives Orbit Score
- Orbit Score takes Live's messages (port 9001) only from the computer set in **OSC > Live computer (host)**. 127.0.0.1 (default) or this computer's own address = only the Live on this computer. Another address = only the Live on that computer. Before, any computer whose Spatial Master pointed here was mixed in.
- Remote control (Orbit Link Out, port 9011) still comes from any computer.
- Ignored senders show in **LOG > CONNECTION** as "ignored: Live on <address> (not the Live computer on the OSC page)". Worth a line in troubleshooting ("Live is running but nothing comes in").
- ~~Orbit Score, Orbit Link In and Orbit Link Out in the beta download are locked~~ (2026-12-05 18:19: back to unlocked — the beta download ships unlocked; do not write that they are locked).

## 2026-12-06 · New section: how Orbit Score handles phase (Iver: "이거 위키에 넣자")
Suggested place: a short "How it sounds / Phase" section after the rendering or speaker pages (EN + KO). Source: device code as of late November (structure unchanged since). Keep it factual, no comparisons with other tools.

**Short version:** the direct sound is kept in phase (minimum-phase HRTF with the time difference given separately, amplitude panning, distance compensation). Only width and room (SPREAD, reverb) are decorrelated on purpose. WFS uses time differences on purpose to build a wavefront.

**Headphones (binaural)**
- Measured MIT KEMAR HRIRs, converted to minimum phase (about 1.33 ms). The filter carries the ear colouring only; the interaural time difference (ITD) is a separate delay before it. So when the direction changes, filters mix without cancelling each other and the time difference moves smoothly.
- HRTF grid 5° (azimuth) × 10° (elevation). Moving to the next grid point crossfades old and new filter over 20 ms.
- Early reflections on headphones: each reflection gets its own time difference (Woodworth formula) and level per ear.

**Speakers — amplitude panning (VBAP / DBAP / AMBI)**
- Gains only, no delay: every speaker plays the same signal at the same moment, so the speakers stay in phase.
- Every model is normalised to the same energy (sum of squares = 1): switching models or moving keeps the level.
- Distance compensation: with speakers at different distances (custom layouts), the nearer speakers are delayed and turned down so all arrive like the farthest one. Aligns phase at the centre.
- Limit (common to amplitude panning): away from the centre (sweet spot) the speakers arrive at different times and some comb-filter colouring appears.

**Speakers — WFS**
- Each speaker gets its own delay and gain, to build a real wavefront. Source outside the array: delay = distance / speed of sound. Source inside (focused): the far speakers fire first so the wave converges on the point.
- Pre-filter: +3 dB per octave from 80 Hz up to the spatial aliasing frequency c / (2 × speaker spacing), flat above.
- Distance compensation is off in WFS (it times itself).

**Decorrelated on purpose**
- SPREAD: part of a spread object stays coherent, the rest goes through 8 different all-pass copies, so neighbouring speakers play uncorrelated versions: a wide, enveloping source instead of a phantom point. All-pass changes phase only, not level.
- Reverb: 8-line FDN, mutually uncorrelated tails; on headphones a decorrelated stereo pair.
- DOPPLER: the distance becomes a delay, so the pitch bends; a small pre-delay keeps the delay from reaching 0 ms when an object moves away.

**Tip for users:** in speaker mode a track's stereo is summed to mono before rendering. Out-of-phase content in a track (stereo wideners, phase-flip effects) can shrink or vanish in the sum: check the sound in mono in front of Spatial Object.

KO (요약, 본문은 위 내용을 번역): 직접음은 위상을 맞추고(최소 위상 HRTF + 두 귀 시간 차 분리, 진폭 패닝, 거리 보정), 넓이와 공간감(SPREAD, 리버브)만 일부러 비상관으로 만든다. WFS는 파면을 만들려고 시간 차를 일부러 쓴다. 스피커 모드에서는 트랙을 모노로 합치므로 역상 성분은 Spatial Object 앞에서 모노로 확인할 것.
