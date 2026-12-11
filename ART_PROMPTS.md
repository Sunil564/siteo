# SITEO website artwork prompts

11 images: 3 hero slides (each in a desktop and a phone version) and 8 small decorative elements.

Every prompt is complete, so copy the whole block. They share one style, which is lighter and closer to the website than the Kutumb deck: white paper, the five SITEO logo colours, and plenty of empty space. Generate in ChatGPT, Gemini or Midjourney (for Midjourney, add the `--ar` value given under each prompt).

**When done:** send the files (any names), and I'll crop, compress and switch them on. They go in `frontend/public/art/` under the names below.

---

## Hero slide 1: `hero-siteo` (one image, full screen)

This replaces the three artworks on the first hero slide. The site places white text over the **left side** on desktop and the **top** on phones, so those areas must be calm and fairly dark.

**Desktop (16:9, about 2560 × 1440):**
```
Cinematic, photorealistic, warm and emotional image at golden-hour dusk on a rooftop terrace in a Rajasthani town, with soft lights coming on across the rooftops below. On the RIGHT half: three generations of one Seervi family stand close together, seen from slightly behind and to the side, looking out at the horizon. A grandfather in a white dhoti-kurta and a red bandhani safa rests his hand on the shoulder of his granddaughter, about 18, holding a college admission letter and books to her chest. Her father, in a simple shirt with a work bag on his shoulder, has an arm around the grandmother in a lehariya odhni, and a small grandson holds her hand. Faces lit softly by the warm sunset, quiet pride and hope. In the deep blue-violet evening sky above them, very faint and subtle, the outline of the map of India is traced by tiny glowing points of light like distant lamps, connected by fine golden threads, the brightest points in Rajasthan and Karnataka, suggesting a family spread across the country and still connected. The LEFT 45% of the frame is calm, darker dusk sky and soft out-of-focus rooftops with no people and no detail, for white headline text. Natural skin tones, shallow depth of field, 35 mm lens, rich warm and deep blue colour grade, gentle film grain. No text, no letters, no logos, no watermark, no border.
```
Midjourney: `--ar 16:9 --style raw`

**Phone version:** use the same prompt, but replace "On the RIGHT half" with "In the LOWER half", and "The LEFT 45% of the frame is calm…" with "The TOP 50% of the frame is calm darker dusk sky, with the faint map of India of glowing points…". Use `--ar 9:16`.

---

## Hero slides (earlier artwork, no longer used on slide 1)

All the text on these slides is written by the website, so the image must have **no words at all**. Each slide needs two versions:
- **Desktop:** 16:9 landscape, about 2560 × 1440. The **left 45% stays almost empty**, because the headline sits there.
- **Phone:** 9:16 portrait, about 1080 × 1920. The **top 55% stays almost empty**, because the headline sits there.

### 1. `hero-education`: Education (pink)

**Desktop:**
```
Hand-painted Indian watercolour illustration with delicate sepia ink linework, bright and airy morning light, on clean white watercolour paper. Wide 16:9 landscape composition. On the RIGHT half of the frame: four Seervi Rajasthani students (two girls, two boys, aged 14 to 20) sitting and standing together on the steps of a pale carved sandstone arch, reading books, one holding a tablet, one laughing, wearing modern school and college clothes with small touches of traditional dress (a bandhani dupatta, a mojari). Marigold flowers and a potted bougainvillea beside them. The LEFT 45% of the image is empty white paper with only a very faint pink watercolour wash fading to white, with no objects, so text can sit there. Colour palette strictly limited to magenta pink #E0176F as the lead colour, with small accents of sky blue #3F86C6, marigold orange #F2901C, royal purple #722E8F and deep teal #00707F, plus warm sandstone neutrals. Soft edges that dissolve into the white paper, optimistic and dignified mood, storybook quality, generous white space. No text, no letters, no numbers, no logos, no watermark, no border.
```
Midjourney: `--ar 16:9 --style raw`

**Phone:**
```
Hand-painted Indian watercolour illustration with delicate sepia ink linework, bright and airy morning light, on clean white watercolour paper. Tall 9:16 portrait composition. In the LOWER 45% of the frame: four Seervi Rajasthani students (two girls, two boys, aged 14 to 20) sitting together on the steps of a pale carved sandstone arch, reading books, one holding a tablet, one laughing, in modern school and college clothes with small traditional touches (a bandhani dupatta, mojaris), marigolds and bougainvillea beside them. The TOP 55% of the image is empty white paper with only a very faint pink wash fading to white, with no objects, so text can sit there. Palette strictly magenta pink #E0176F leading, small accents of sky blue #3F86C6, marigold orange #F2901C, royal purple #722E8F, deep teal #00707F and warm sandstone neutrals. Soft edges dissolving into white, optimistic, storybook quality. No text, no letters, no numbers, no logos, no watermark, no border.
```
Midjourney: `--ar 9:16 --style raw`

### 2. `hero-trade`: Trade (orange)

**Desktop:**
```
Hand-painted Indian watercolour illustration with delicate sepia ink linework, bright warm daylight, on clean white watercolour paper. Wide 16:9 landscape composition. On the RIGHT half of the frame: a lively Indian market street of small family shops (a hardware store, a cloth shop with folded fabric, a sweet shop) with Seervi shopkeepers greeting customers and shaking hands with a young businesswoman holding a laptop bag. The street gently opens, towards the far right edge, onto a soft modern city skyline with glass towers and a small airplane in the sky, showing trade going from home towns to the world. Strings of marigold garlands over the shops. The LEFT 45% of the image is empty white paper with only a very faint orange watercolour wash fading to white, with no objects, so text can sit there. Colour palette strictly limited to marigold orange #F2901C as the lead colour, with small accents of magenta pink #E0176F, sky blue #3F86C6, royal purple #722E8F and deep teal #00707F, plus warm sandstone neutrals. Soft edges dissolving into the white paper, energetic and hopeful, storybook quality, generous white space. No text, no letters, no shop signs with writing, no numbers, no logos, no watermark, no border.
```
Midjourney: `--ar 16:9 --style raw`

**Phone:**
```
Hand-painted Indian watercolour illustration with delicate sepia ink linework, bright warm daylight, on clean white watercolour paper. Tall 9:16 portrait composition. In the LOWER 45% of the frame: a lively Indian market street of small family shops (cloth shop, sweet shop, hardware store) with a Seervi shopkeeper shaking hands with a young businesswoman holding a laptop bag, marigold garlands overhead, and a soft modern city skyline with glass towers rising faintly behind the shops. The TOP 55% of the image is empty white paper with only a very faint orange wash fading to white and a tiny airplane far up in one corner, so text can sit there. Palette strictly marigold orange #F2901C leading, small accents of magenta pink #E0176F, sky blue #3F86C6, royal purple #722E8F, deep teal #00707F and warm sandstone neutrals. Soft edges dissolving into white, hopeful, storybook quality. No text, no letters, no shop signs with writing, no numbers, no logos, no watermark, no border.
```
Midjourney: `--ar 9:16 --style raw`

### 3. `hero-community`: Community (teal)

**Desktop:**
```
Hand-painted Indian watercolour illustration with delicate sepia ink linework, soft golden late-afternoon light, on clean white watercolour paper. Wide 16:9 landscape composition. On the RIGHT half of the frame: three generations of a Seervi Rajasthani family together in the courtyard of a pale sandstone haveli: a grandfather in a white dhoti and a teal safa sitting on a charpai, a grandmother in a lehariya odhni smiling, their son and daughter-in-law, and two small grandchildren, one showing the grandfather something on a phone. A neem tree gives shade, with a brass water pot and marigolds nearby. The LEFT 45% of the image is empty white paper with only a very faint teal watercolour wash fading to white, with no objects, so text can sit there. Colour palette strictly limited to deep teal #00707F as the lead colour, with small accents of magenta pink #E0176F, sky blue #3F86C6, marigold orange #F2901C and royal purple #722E8F, plus warm sandstone neutrals. Soft edges dissolving into the white paper, warm and caring mood, storybook quality, generous white space. No text, no letters, no numbers, no logos, no watermark, no border.
```
Midjourney: `--ar 16:9 --style raw`

**Phone:**
```
Hand-painted Indian watercolour illustration with delicate sepia ink linework, soft golden late-afternoon light, on clean white watercolour paper. Tall 9:16 portrait composition. In the LOWER 45% of the frame: three generations of a Seervi Rajasthani family in a sandstone haveli courtyard: a grandfather in a white dhoti and teal safa on a charpai, a grandmother in a lehariya odhni, their son and daughter-in-law, and two small grandchildren, one showing the grandfather something on a phone, under a neem tree with marigolds nearby. The TOP 55% of the image is empty white paper with only a very faint teal wash fading to white, with no objects, so text can sit there. Palette strictly deep teal #00707F leading, small accents of magenta pink #E0176F, sky blue #3F86C6, marigold orange #F2901C, royal purple #722E8F and warm sandstone neutrals. Soft edges dissolving into white, warm and caring, storybook quality. No text, no letters, no numbers, no logos, no watermark, no border.
```
Midjourney: `--ar 9:16 --style raw`

---

## Decorative elements (small, subtle, they fade in once)

These sit beside content, so each must be **one isolated object on a pure white background** with edges that dissolve into white. No box, no ground plane, no shadow rectangle. The website blends the white away. Save them as PNG.

### 4. `decor-stepwell`: beside "Five words SITEO works by" (5:4)
```
Single isolated hand-painted watercolour illustration with fine sepia ink linework of an Indian stepwell seen from the front, built as five stacked tiers of carved arches getting smaller towards the top, a small chhatri pavilion at the top. Each tier is washed in one colour, from bottom to top: magenta pink #E0176F, sky blue #3F86C6, marigold orange #F2901C, royal purple #722E8F, deep teal #00707F, softly faded and light, with sandstone steps. Still water at the base reflecting the colours. Isolated on a pure white background, edges dissolving softly into white, no ground shadow, lots of white margin around it, light and airy. No text, no logos, no border.
```
Midjourney: `--ar 5:4 --style raw`

### 5. `decor-banyan`: under "What SITEO does" (1:1)
```
Single isolated hand-painted watercolour illustration with fine sepia ink linework of a wide old banyan tree with many hanging aerial roots, light fresh green leaves washed with hints of deep teal #00707F, and a few small marigold-orange #F2901C and magenta-pink #E0176F flowers on the ground. Three tiny figures (an elder, a parent and a child in Rajasthani dress) stand at its base for scale. Isolated on a pure white background, the roots and leaves fading softly into white at the edges, no ground shadow, generous white margin, light and airy. No text, no logos, no border.
```
Midjourney: `--ar 1:1 --style raw`

### 6. `decor-toran`: hangs above the Expo section (very wide)
```
Hand-painted watercolour illustration with fine sepia ink linework of a festive Indian toran garland hanging across the very top edge of the image: a scalloped row of marigold flowers in orange #F2901C, green mango leaves, and small hanging cloth triangles and tassels in magenta pink #E0176F, sky blue #3F86C6, royal purple #722E8F and deep teal #00707F, with tiny brass bells. The garland runs edge to edge in gentle drooping loops. Everything below the garland is pure white. Pure white background, soft edges, light and joyful. No text, no logos, no border.
```
Generate as wide as your tool allows (Midjourney `--ar 6:1 --style raw`; ChatGPT or Gemini: widest landscape). I'll crop it to 6:1.

### 7. `decor-jharokha`: beside "Two flagship projects" (3:4)
```
Single isolated hand-painted watercolour illustration with fine sepia ink linework of an ornate carved pale sandstone jharokha balcony window from a Rajasthani haveli, with a small domed canopy, delicate jali lattice, and a few hanging marigold strings in orange #F2901C. Small inlay accents in magenta pink #E0176F and deep teal #00707F. A small lit brass diya sits on the sill. Isolated on a pure white background, edges dissolving softly into white, no wall behind it, no ground shadow, generous white margin, light and airy. No text, no logos, no border.
```
Midjourney: `--ar 3:4 --style raw`

### 8. `decor-horizon`: closes "Goals for 2031" (5:1 panorama)
```
Long horizontal hand-painted watercolour panorama with fine sepia ink linework, reading left to right as a journey: a small Rajasthani desert village with mud houses, a white temple with a saffron flag and a camel on the far left; then green Karnataka fields with coconut palms and a small town; then a modern city skyline with glass towers and a small airplane on the far right. A thin path runs through the whole scene with tiny figures of Seervi families walking along it. Light washes of deep teal #00707F, sky blue #3F86C6, marigold orange #F2901C, magenta pink #E0176F and royal purple #722E8F on sandstone neutrals. The art sits along the bottom of the frame, the sky above is pure white, and both ends fade into white. Pure white background, light, airy and hopeful. No text, no logos, no border.
```
Midjourney: `--ar 5:1 --style raw` (other tools: the widest landscape you can get, and I'll crop it).

### 9. `decor-diya`: beside "Four ways to be part of SITEO" (1:1)
```
Single isolated hand-painted watercolour illustration with fine sepia ink linework of a small lit brass diya oil lamp with a warm flame, resting on a small round rangoli of petals in magenta pink #E0176F, marigold orange #F2901C, royal purple #722E8F, sky blue #3F86C6 and deep teal #00707F, with a few loose marigold petals around it. Seen from a slight top angle. Isolated on a pure white background, edges dissolving into white, no ground shadow, generous white margin, warm and welcoming. No text, no logos, no border.
```
Midjourney: `--ar 1:1 --style raw`

### 10. `decor-caravan`: closes the About page story (5:1 panorama)
```
Long horizontal hand-painted watercolour panorama with fine sepia ink linework of a small camel caravan crossing soft sand dunes, led by a man in a white dhoti and a marigold-orange #F2901C safa, followed by a family walking beside the camels, camels carrying colourful saddle cloths in magenta pink #E0176F, royal purple #722E8F and deep teal #00707F, with a faint distant Rajasthani town with a fort on the right. Light sky blue #3F86C6 hints in the far hills. The art sits along the bottom of the frame, the sky above is pure white, and both ends fade into white. Pure white background, light and gentle, sense of a long journey. No text, no logos, no border.
```
Midjourney: `--ar 5:1 --style raw` (other tools: widest landscape, and I'll crop it).

### 11. `decor-skyline`: above the footer on every page (6:1 panorama)
```
Long horizontal hand-painted watercolour panorama with fine sepia ink linework of a Rajasthani town skyline: clustered blue-washed and sandstone houses, a white marble temple with a saffron flag, a hilltop fort with ramparts, a stepwell, a domed chhatri, bougainvillea and a large banyan tree, with small birds in the sky. Light washes of sky blue #3F86C6, magenta pink #E0176F, marigold orange #F2901C, royal purple #722E8F and deep teal #00707F on sandstone neutrals. The skyline sits along the bottom of the frame, the sky above is pure white, and both ends fade into white. Pure white background, light, airy and proud. No text, no logos, no border.
```
Midjourney: `--ar 6:1 --style raw` (other tools: widest landscape, and I'll crop it).

---

## Flagship projects (optional: high-resolution versions)

The site now uses the architect's concept renders from the SITEO / Seervi Capital presentation. They are realistic but small (825 px and 1280 px wide) and have signboard text baked in. Use these prompts only if you want sharper versions without text. Attach the deck render as an image reference so the design stays the same.

### 12. `project-bhavan`: portrait 2:3 (about 1600 × 2400)
```
Photorealistic architectural visualisation, eye-level street view at golden-hour dusk, of a modern six-storey community building in a Karnataka city. Charcoal-grey and warm beige stone facade, a full-height glass curtain-wall stair core with vertical white fins in the centre, recessed balconies with glass railings and potted plants on the right, a wooden pergola and terrace garden on the roof, warm interior lights glowing. Ground floor: a bright health centre with a glass shopfront and a diagnostic centre beside it, broad entrance steps, a low boundary wall with black metal gates, a few parked cars, neat hedges and palm trees. Clear blue sky with soft clouds. Realistic materials and reflections, architectural photography, 24 mm lens, sharp detail. No text, no signboards, no lettering, no logos, no watermark.
```
Midjourney: `--ar 2:3 --style raw`

### 13. `project-village`: wide 16:9 (about 2400 × 1350)
```
Photorealistic architectural visualisation at blue-hour dusk of the grand entrance of a premium senior citizen wellness village in Karnataka: a wide stone-and-timber gateway with a sloping roof canopy and warm downlights, a security cabin, black metal gates open onto a landscaped driveway with a fountain, leading to a pavilion-style main hall with a pyramidal tiled roof. Lush tropical landscaping, coconut palms, flowering shrubs and garden lights. A calm, welcoming, high-end atmosphere. Realistic materials and lighting, architectural photography, sharp detail. No text, no signboards, no lettering, no logos, no watermark.
```
Midjourney: `--ar 16:9 --style raw`
