# Shuvo's Study Abroad World (3D)

A private review build made on 21 December 2026. Nothing was deployed to production.

## Where it lives

- `world.html` is the full-screen experience.
- On the homepage, the "Destinations" section now shows the same world in place of the old particle globe (`world.html?embed=1` in an iframe, from the same site).
- `globe.js` is no longer loaded.

| File | What it does |
|---|---|
| `world-character.js` | Sharowar Shuvo as an articulated, procedural clay character (no downloaded model). |
| `world-scene.js` | The world: a central airport island, four country islands, arched bridges, landmarks, animals, traffic, boats, clouds and birds. |
| `world.js` | Journey states, the camera, picking, the destination panel, sound, pause, reduced motion, the map fallback and the homepage link-up. |
| `world.css` | The interface layer. |

Everything is built in code with Three.js r128, the same library the old globe loaded from cdnjs. There are no paid assets, no images to download and no outside APIs.

## The character

- **Look:** brown double-breasted suit, blue-and-white striped shirt with an open collar, brown shoes, burgundy rectangular sunglasses, textured black hair, a full beard along the jaw, a smile and a silver wristwatch.
- **Both hands are empty.** There is no globe, tablet or other object, and no gold styling.
- **Joints:** hips, knees, ankles, shoulders, elbows, wrists and the head.
- **Animations:**
  - idle breathing and small head turns;
  - blinking every 3–6 seconds;
  - a one-hand wave and pointing;
  - turning smoothly along the road;
  - walking, with opposite arm and leg swing, knee bend and body bob;
  - an open-hand gesture on arrival.
- The walk cycle advances with the distance covered, so the feet do not slide.
- **Replaceable:** a sculpted, rigged GLB model can take over later through a small adapter that exposes the same methods (`object3D`, `setMove`, `play`, `faceYaw`, `update`).

## The world

The layout follows your reference image:

| Position | Island |
|---|---|
| Centre | Airport island: terminal, control tower and a plane that takes off now and then |
| Top left | United Kingdom |
| Top right | Canada |
| Bottom left | Australia |
| Bottom right | New Zealand |

- Each island is joined to the centre by a white-and-blue arched bridge.
- One curve per country drives the walkway, the bridge deck and Shuvo's steps, so he always walks on the visible path and over the bridge.
- Scenery is kept off the paths.

What is on each island:

- **Australia:** sail-shell Opera House, harbour arch bridge, beach, boats, a kangaroo that hops every 5–9 seconds, eucalyptus trees and palms, a campus and a flag.
- **New Zealand:** Sky Tower, snow-capped mountains, hills, a lake with a waterfall, sheep that graze, look up and step, a kiwi, a fence, farmhouses and a campus.
- **United Kingdom:**
  - a red-brick university with a clock tower;
  - an Elizabeth Tower-style clock with moving hands;
  - a canal with a Tower Bridge-style crossing;
  - a double-decker bus whose wheels turn, and which stops at the bus stop;
  - a phone box, lamps, chimney smoke and a flag.
- **Canada:** CN Tower, skyline, maple and pine trees, snowy mountains, a lake with a canoe and a dock, cabins with smoke, a deer that looks around, falling leaves and a flag.

## What a visitor does

1. The world fades in. Shuvo waves and says "Hey, I'm Shuvo! Where would you like to study?" The intro can be skipped with a tap.
2. They choose a country by tapping its sign, its landmark, a country button, or the matching button on the homepage.
3. The sign bounces and light pulses run along the route. Shuvo turns, points and walks across the bridge in 4–7 seconds while the camera follows. **Skip journey** jumps straight to the arrival.
4. At the destination, Shuvo turns to the visitor and makes the open-hand gesture. The panel shows the welcome text and three actions:
   - **Explore Courses** opens the Course Finder already filtered to that country.
   - **Check My Readiness** opens the Readiness Hub with the country filled in.
   - **Book a Consultation** opens the existing booking form with the country filled in. On the homepage it scrolls to the form on the same page.
5. **Back to World** walks Shuvo home. Choosing another country while at one walks him back first, then on to the new one.

## Accessibility, phones and performance

- **Interface:** Bangla and English, a sound toggle (muted by default; gentle sea, birds and footsteps made in the browser), a pause button, Escape to go back, keyboard-reachable buttons and focus moved to the panel heading.
- **Phones and tablets:** large country buttons, a bottom-sheet panel, and their own overview and arrival camera angles.
- **Reduced motion:** a short fade instead of walking and flying, with the scenery paused.
- **Speed:**
  - lower resolution and a smaller shadow map on phones;
  - trees and flowers drawn in batches;
  - if early frames are slow, the page drops shadows and resolution;
  - drawing pauses when the tab is hidden or the homepage section is scrolled away.
- **No 3D available:** a simple map with the four countries and the same panel and actions.

## Tests run

Run in headless Chromium, which draws 3D in software, so it is much slower than a real device.

- **Desktop 1440 px, phone 390 px and reduced motion:**
  - all four journeys;
  - arriving, then going back each time;
  - skip journey;
  - choosing a second country while at one;
  - pause and language.
- **Homepage embed, desktop and phone:**
  - a homepage country button makes Shuvo walk there;
  - choosing in the world updates the guide;
  - in-world links open the main page;
  - in-world booking scrolls to the form with the country selected.
- **No 3D:** the map fallback with its panels.
- **The rest of the site:** regression tests for the existing pages.

## Not done or not verifiable here

- **The character is a procedural prototype,** not a sculpted likeness. For an exact likeness, a 3D artist can sculpt and rig a GLB and drop it in through the adapter.
- **Real frame rates on phones were not measured.** The test machine has no graphics card. Watch for smoothness on a mid-range Android phone.
- **No real photos or licensed models:** landmarks are simple original shapes inspired by the real buildings.
