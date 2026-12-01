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
