# Next Stop Abroad — Hero Image Prompt Pack

Adapted from the "Offshore by Noon" 3D parallax method for Next Stop Abroad (Sharowar Shuvo).

**কীভাবে ব্যবহার করবে:** নিচের prompt-গুলো Google Flow (Nano Banana) অথবা ChatGPT image-এ ক্রম অনুযায়ী দেবে। Prompt ইংরেজিতেই রাখা হয়েছে, কারণ image model ইংরেজিতে সবচেয়ে ভালো কাজ করে। যে ছবিগুলো আসবে, সেগুলো আমাকে পাঠালে আমি ওয়েবসাইটে বসিয়ে দেব।

**গুরুত্বপূর্ণ:** তোমার ছবি AI দিয়ে নতুন করে বানানো হবে না। Hero-তে তোমার নিজের transparent ছবিটাই আলাদা একটা layer হিসেবে কোডে বসবে। তাই সব prompt-এ বলা আছে, scene-এ কোনো মানুষ থাকবে না, আর ডান পাশে তোমার জন্য জায়গা খালি থাকবে।

---

## PROMPT 01 — Generate the hero image

```
A breathtaking, photorealistic, cinematic photograph for the fullscreen hero section of a premium international education consultancy website.

The scene is Sydney Harbour, Australia, on a bright, clear late-morning, seen from an elevated aerial viewpoint slightly above and in front of the Sydney Opera House, with soft white clouds drifting below and around the camera.

The image must be specifically designed for a layered 3D parallax scrolling animation, with exactly six clearly distinguishable depth planes:

- Sky: A vast, luminous, high-key sky with a very soft gradient from pale cerulean at the top to almost-white near the horizon. A few soft, delicate white clouds only toward the outer edges. Keep the upper and central areas clean, bright and open.

- Distant background: The Sydney Harbour Bridge and the Sydney CBD skyline, softened by gentle atmospheric haze, on the left half of the composition. Recognisable silhouettes, low contrast, pale blue-grey tones, clearly far away.

- Background: A wide stretch of calm, deep-blue harbour water between the distant skyline and the Opera House, with subtle ripples, soft sunlight glints and a few tiny white wakes. Clearly separated in tone from the sky and the skyline.

- Midground: The Sydney Opera House on Bennelong Point, crisp and detailed, its white tiled sails glowing in soft sunlight with gentle shadows. Positioned slightly left of centre, occupying roughly the lower third of the image, with a strong, clean silhouette against the water.

- Aircraft: A single sleek, modern, white long-range business jet flying from right to left across the upper-left third of the sky, slightly banking, sunlight catching the fuselage, with a faint thin contrail. Small enough to feel elegant, large enough to be clearly detailed. No airline logos or text.

- Foreground: Soft, voluminous, sunlit white clouds and fine mist very close to the camera, framing the bottom edge and both lower corners. Slight depth-of-field blur. Keep the centre and the right-centre area of the frame unobstructed.

COMPOSITION:
Leave the RIGHT-CENTRE area of the image (from about 55% to 95% of the width, lower 65% of the height) visually calm and open: only sky, soft haze and water there, no landmarks and no aircraft. A person will be composited into this area later as a separate layer.
Leave generous negative space across the upper and central sky, almost the full width, for oversized website typography that will sit behind the person.
Do not place the aircraft or the Opera House in the right-centre area.

LIGHT:
Bright, soft, natural late-morning sunlight coming from the front-left of the camera, matching a portrait lit from the left. Clean, airy, premium, high-key, with gentle contrast. Sophisticated cinematic colour grading: whites, pale sky blues, harbour blue and warm sandstone accents.

All six depth planes must be immediately visually distinguishable, with strong natural separation in colour, brightness, texture, scale and distance. Keep simple, natural boundaries between planes. Avoid mist crossing multiple planes, except the foreground cloud layer.

The visual quality of a flagship global campaign for a luxury airline or a world-class university.

Avoid: generic stock photography, tourists, boats crowding the water, people, sunset or night lighting, dramatic storm clouds, oversaturated HDR, fish-eye distortion, fantasy elements.

Landscape 16:9 aspect ratio. Edge-to-edge composition. No people. No text, typography, logos, watermarks or borders. One complete seamless photograph, not layers or a collage.
```

---

## PROMPT 02 — Separate the six layers

```
Using the attached image as the exact visual reference, separate this photograph into six individual image layers for a layered 3D parallax scrolling animation on a website.

Generate these six separate images:

1. SKY
Recreate the complete sky with its gradient, clouds and lighting. Remove the skyline, bridge, water, Opera House, aircraft and foreground clouds. Reconstruct all hidden areas of the sky across the whole canvas.
Output: a full-frame opaque image.

2. SKYLINE AND HARBOUR BRIDGE
Isolate the distant Sydney CBD skyline and the Harbour Bridge with their exact silhouette, haze, colours and lighting. Extend them slightly below their original waterline to allow vertical movement.
Output: a transparent PNG with only the skyline and bridge in their exact original position.

3. HARBOUR WATER
Isolate the harbour water. Reconstruct the water hidden behind the Opera House and extend it across the full width and down to the bottom edge. Keep the original waterline.
Output: a transparent PNG with full transparency above the waterline.

4. SYDNEY OPERA HOUSE
Isolate the Opera House and Bennelong Point with exact shape, sails, tiles, shadows and lighting. Include the base, feathered softly into the water.
Output: a transparent PNG in its exact original position.

5. AIRCRAFT
Isolate only the business jet and its faint contrail, with clean natural edges and a soft, semi-transparent contrail.
Output: a transparent PNG in its exact original position.

6. FOREGROUND CLOUDS AND MIST
Isolate only the close foreground clouds and mist at the bottom edge and lower corners, with natural partial transparency.
Output: a transparent PNG in its exact original position.

CRITICAL REQUIREMENTS:
- Every image must have exactly the same pixel dimensions as the reference image.
- Do not crop, zoom, resize, rotate or reposition any element.
- Do not redesign or reinterpret the photograph; only reconstruct hidden areas where necessary.
- Allow sufficient overlap between adjacent layers to prevent gaps during vertical parallax movement.
- Layers 2–6 must have genuine transparent alpha backgrounds: no white, black or checkerboard backgrounds.
- No halos, coloured outlines or rough cutout edges.
- Do not duplicate elements across layers.
- Stacked in order 1→6, the result must look virtually identical to the reference.

Generate six individual full-resolution image files. No collage, grid, labels or watermarks.
```

---

## PROMPT 03 — Destination hero images (one per country, used later in the Country Explorer)

প্রতিটা দেশের জন্য Prompt 01-এর মতো একই আলো, একই স্টাইল আর একই 16:9 রাখবে। শুধু landmark বদলাবে। এগুলো layer করার দরকার নেই, একটা ছবি হলেই চলবে।

```
A photorealistic, cinematic, high-key aerial photograph in the same visual style as the attached reference: bright soft late-morning light from the front-left, pale sky, soft white clouds close to the camera at the bottom edge, generous open sky for typography, no people, no text, no logos, 16:9.

Landmark: [CHOOSE ONE]
- CANADA: The Toronto skyline with the CN Tower beside Lake Ontario, a few autumn maple trees in warm red at the lower edge.
- NEW ZEALAND: Auckland with the Sky Tower and the harbour, green volcanic hills and Rangitoto Island in the distance.
- UNITED KINGDOM: London's Elizabeth Tower (Big Ben) and the Houses of Parliament beside the River Thames, with Westminster Bridge.
- AUSTRALIA (alternate): Melbourne skyline along the Yarra River at the same time of day.

Keep the right-centre area of the frame calm and open for a person composited later.
```

---

## ফাইল পাঠানোর নিয়ম

- PNG ফরম্যাট, পূর্ণ resolution (অন্তত 2K)।
- নাম দেবে এভাবে: `hero-0-reference.png`, `hero-1-sky.png`, `hero-2-skyline.png`, `hero-3-water.png`, `hero-4-opera.png`, `hero-5-jet.png`, `hero-6-foreground.png`, `dest-canada.png`, `dest-nz.png`, `dest-uk.png`।
- কোনো layer-এর পেছনে সাদা বা চেকবোর্ড ব্যাকগ্রাউন্ড এলে সেটা আবার generate করবে।
- তোমার নিজের দুইটা ছবি (3D কার্টুন আর আসল ছবি) আমার কাছে আছে। সেগুলো আর পাঠাতে হবে না।
