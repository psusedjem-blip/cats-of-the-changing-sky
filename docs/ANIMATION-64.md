# 64-pose character motion work

The target is 64 distinct visible poses per motion, per playable form: four
adults and four kittens. A higher display refresh rate alone does not create
new poses. Motion must also retain each cat's approved face, planted paws,
transparent cutout, body scale, and continuity at state changes.

## Current playable art at local v3.39.0

| Form | Ground walk | Launch | Rise | Apex | Fall | Bell contact | Ground landing |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Zima adult | 64 | 64 | 64 | 64 | 64 | 16 | 16 |
| Earl, Betty, Gracie adults | 64 each | 64 each | 64 each | 64 each | 64 each | 16 per contact direction | 64 each |
| All kittens | 64 each | 64 each | 64 each | 64 each | 64 each | 64 per contact direction | 64 each |

The game switches between launch, rise, apex, fall, and landing according to
velocity and contact. Some of those states last less than a tenth of a second;
their 64 poses must be sampled across the actual motion timeline rather than
forced through the screen in that brief interval. Ground cycles should follow
distance travelled so the feet do not slide when movement speed changes.

## Sources and review findings

- Earl, Betty, and Gracie each have 64 adult walk poses in their registered
  `art-source/characters/<cat>/source-256.png` masters. The packed atlases are
  playable and preserve their seasonal scarf and ribbon colors. The source
  contains measured and brisk gait sections; their handoff needs a continuous
  playthrough review at changing movement speeds.
- The older Zima 256-pose master does not match the approved face. His playable
  64-frame walk derives new in-between steps from the approved 32-frame sheet.
- The kittens' 64-frame walks omit the earlier held frames and interpolate
  between the accepted silhouettes. No neighboring packaged frames are
  identical at game size. These frames improve temporal spacing but do not
  create 64 independently painted leg poses; further articulation is needed
  for the life-like target.
- Adult launch, rise, apex, and fall now have 64 visible cells each. Zima uses in-betweens
  from his approved playable 16-pose sheets; the other adults use their
  registered source masters plus temporal in-betweens. These are not 64
  independently painted poses. The runtime maps these four states to velocity,
  holding the last fall pose rather than looping to the start. A few opening
  rise poses were trimmed where they repeated launch or reset the body angle.
- `scripts/prepare-companion-air-64.py` records the companion atlas preparation.
  It needs each local `art-source` master and the local `review/rife49.onnx`
  model; those large art-production inputs are outside the extension ZIP.
- The current local package replaces the older adult launch, rise, apex, and
  fall sheets. Keep every package under Mozilla's 200 MB limit; check the
  actual ZIP after each art addition.
- Earl's registered rise master changes from an extended leap to a tucked
  restart halfway through its 32 cells. The playable 64-cell rise follows
  the continuous extension before that reset. His fall omits seven opening
  horizontal source poses that jumped after the nose-down apex.
- The companion ground-landing sheets use only the crouch-to-stand sections
  of their registered contact masters. Their frames are bottom-registered to
  the same paw line, and the loaded-game review compares their first and last
  frames with fall and idle. The 64 cells include generated in-betweens.
- The kitten launch, rise, fall, apex, four directional contacts, and ground
  landing sheets now load in play. Each has 64 distinct transparent cells.
  Frames between approved keys are temporal in-betweens, not independently
  painted new anatomy.
- A 2026-10-12 browser playback probe sampled all four adult and kitten forms
  at 150, 420, and 620 pixels/second at 60 and 120 Hz. At 620 pixels/second,
  the six-pixel distance step skips 43 cells in 60 rendered ticks, while 120 Hz
  samples all 64. Expanded walks now blend adjacent poses through their full
  distance interval, including kittens, so a skipped cell does not introduce
  the previous hard cut. This does not make every cell visible at 60 Hz.
- A 2026-10-13 loaded-game contact sheet sampled launch, rise, apex, fall,
  bell contact, ground landing, and idle for all eight forms. Corrected captures
  are under `%TEMP%/zima-motion-boundaries`. This capture predates the new event
  sheets. Two image-generated Zima kitten key-pose boards were rejected
  for red/yellow edge debris; neither was packed into the game. Review copies
  are under `review/animation-rejected-20261013`.
- A later 60/120 Hz first-arc probe ran all eight forms without page errors.
  Zima kitten displayed the same apex key for 17 sampled 60 Hz frames or 34
  sampled 120 Hz frames in its three-second route. Blending the last rise key
  into the first fall key created doubled translucent limbs at the midpoint,
  so that experiment was reverted. The later RIFE interpolation from the same
  approved keys produced solid silhouettes at the midpoint. Underside-bell and
  airborne-visitor contact holds are now 0.06 seconds.
- Twenty-four seasonal and festival background layers were losslessly repacked
  to leave room for future motion atlases under AMO's 200 MB limit. Each WebP
  was decoded and compared pixel for pixel with its source PNG; originals stay
  in the repository as art sources.

## 3.39.0 event-art review

- `scripts/build-kitten-events.py` builds 24 compact kitten event sheets from
  approved playable keys. `scripts/build-companion-contacts.py` builds 12
  compact adult contact sheets from approved fall, event, and launch/landing
  art. Both use local `review/rife49.onnx`; neither model nor previews ship.
- `scripts/qa-kitten-events.py` found 64 distinct, intact cells in each new
  kitten sheet. `scripts/qa-companion-contacts.py` found 16 in each adult sheet.
  The source keys remain the visual identity reference.
- Loaded Chrome sampled all 36 new event families at game size with zero page
  errors. `scripts/qa-event-temporal.cjs` sampled 72 form/state/refresh cases
  at 60 and 120 Hz; all changed through their displayed timeline. These are
  scripted state samples, not a player-facing judgment of every transition.
- The store and Firefox upload archives contain the new motion art and remain
  under 200,000,000 bytes. A future art pass can add independently drawn paw,
  body, and tail articulation where interpolation still looks restrained.

## Future authored art

1. Establish a frame and transition review for each form: slow walk, fast
   walk, launch to rise, rise to apex, apex to fall, fall to contact, and
   landing to idle. Capture those in the running game, including both facing
   directions and the ground line.
2. Review the new walk loops and speed changes in play. Add articulated leg,
   body, and tail movement to Zima and the kittens where interpolation merely
   fills time between existing poses. Do not treat a 64-cell count as visual
   acceptance.
3. Review the head, scarf or bow, paws, and silhouette at every state boundary
   during manual play. Preserve transparent alpha and avoid double limbs or
   detached parts when replacing an interpolation with new painted keys.

This document tracks art production and QA. It is separate from the player
README and does not claim that the full 64-pose target is implemented.
