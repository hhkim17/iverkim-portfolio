# Orbit Score wiki — pending changes

Changes made to Orbit Score that the wiki (`index.html`) does not cover yet.
Written from the development conversation; the wiki is edited in another conversation.
Add new items under **Pending** with a date. The wiki conversation moves them to **Done** once they are in the wiki (EN and KO).

## Pending

(nothing)


- 2026-12-01 · Trademark line in the footer (EN and KO), next to the HRTF credit: "Ableton and Live are trademarks of Ableton AG; Max and Max for Live of Cycling '74; TouchDesigner of Derivative Inc. Orbit Score is an independent product, not affiliated with or endorsed by them or by other spatial audio software makers." Where the wiki names SPAT Revolution, 4DSOUND or WFSCollider, keep it factual. Always write the full name "Orbit Score", never "Orbit" alone.
- 2026-12-01 · **HRTF credit (required)** (a Credits / third-party line in the wiki, e.g. in the overview footer or the Binaural section, EN and KO): "Binaural rendering uses the MIT Media Lab KEMAR HRTF measurements: Bill Gardner and Keith Martin, *HRTF Measurements of a KEMAR Dummy-Head Microphone*, MIT Media Lab Perceptual Computing Technical Report #280, 1994." The data is free for commercial use on condition that the authors are cited, so this must be visible. Same line added to LICENSE.txt and the device README.

## Screenshot and video theme (from 2026-12-01)

- Wiki screenshots: WHITE theme (VIEW → THEME: WHITE)
- Tutorial screenshots: BLACK theme
- Tutorial videos: WHITE theme

## Pending (screenshots only)

- **Wiki pictures in WHITE**: ui-3d (7.1), ui-editor (2.1), ui-scenes (5.1), ui-live (7.2) are BLACK; retake them in WHITE.
- **Spatial Object device** (FIG. 8.1, `media/dev-object.jpg`): new layout, the POSITION / CENTER OF THE MOTION label, the "now" readout, "Orbit Score · © 2026 Iver Kim".

## Done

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
