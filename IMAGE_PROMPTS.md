# SITEO website: image slots and prompts

Every picture on the site is a named slot in `frontend/src/lib/photos.ts`. Until a file is added, the slot shows a soft tinted placeholder with its id in the corner (for example "Image: hero-students"), so you can see exactly where it goes.

## How to add a picture

1. Save the image as `frontend/public/photos/<slot-id>.jpg` (for example `hero-students.jpg`). JPG, about 2000px on the long side, under 400 KB.
2. In `frontend/src/lib/photos.ts`, set that slot's `src` to `"/photos/<slot-id>.jpg"`.
3. Push. Vercel rebuilds on its own.

---

## A. Expo photos (done)

Picked from the Seervi Expo 2026 Drive folder ("123"), with the social-post header and footer cropped off, resized and compressed. To swap one, replace the file in `frontend/public/photos/` with the same name.

| Slot id | Source file | Where it shows |
|---|---|---|
| `hero-expo-crowd` | 14.jpg (elder in red safa) | Home hero, large |
| `hero-students` | 34.jpg (students with certificates) | Home hero |
| `hero-business` | 3.jpg (two members on stage) | Home hero |
| `expo-stage` | IMG_2226.JPG (group on main stage) | Home expo section, Expo page banner |
| `expo-drone` | IMG_2023.JPG (packed session hall) | Home expo section, Expo gallery |
| `expo-stalls` | 76.jpg (exhibitors at stall) | Home expo section |
| `expo-candid-1` to `-8` | 79, 75, 57, 82, 46, 9, 68, 83 | Expo page gallery |
| `about-community` | 8.jpg (members at a stall) | About page |
| `about-youth` | 40.jpg (students on stage) | About page |
| `work-skills` | 81.jpg (volunteers in uniform) | What we do |
| `work-women` | 44.jpg (woman leader with student) | What we do |
| `join-volunteers` | IMG_E2186.JPG (organising team) | About page |

---

## B. Images to generate

Still needed: **`project-bhavan`** and **`project-village`** (the two concept visuals, prompts at the end of this section). The other prompts are optional, if you ever want a generated picture instead of an expo photo.

Paste each prompt as it is into your image tool (Midjourney, Ideogram, GPT image, Flux, Higgsfield, etc.). All of them share one look: bright, natural daylight, warm and optimistic, real people, no text in the image. Avoid dark or moody results.

### `hero-students` (square or 4:5)
```
Candid documentary photograph of three Indian teenage students, two girls and one boy, from a Rajasthani-origin family living in Bengaluru, studying together at a wooden table in a bright classroom. One girl explains something on a notebook while the others lean in and smile. Morning daylight from large windows, white walls, a few books and a laptop. Natural skin tones, school uniforms in light blue and white. Shot on a 35mm lens at f/2.8, shallow depth of field, soft natural colour grading, optimistic and real. No text, no logos, no watermark.
```

### `about-community` (landscape 3:2, wide)
```
Warm candid photograph of a large Indian family of three generations gathered in the open courtyard of a home in Karnataka: a grandfather in a white kurta and a bright orange Rajasthani safa turban, a grandmother in a pink and orange odhni, parents and young children laughing together. Late afternoon golden daylight, potted plants, a whitewashed wall with a teal door. Natural, unposed, joyful, documentary style, 35mm lens, true-to-life colours. No text, no logos, no watermark.
```

### `about-youth` (portrait 3:4)
```
Candid photograph of a young Indian woman entrepreneur in her late twenties talking with an older male mentor in his fifties wearing a light blue shirt, sitting across a table in a bright modern co-working space in Bengaluru. She is presenting an idea on a tablet and he is listening and smiling. Clean white and light-wood interior, large windows, soft daylight. Natural, professional, hopeful. 50mm lens, shallow depth of field. No text, no logos, no watermark.
```

### `work-skills` (portrait 3:4)
```
Documentary photograph of a hands-on skill development workshop in a bright training room in Karnataka: young Indian men and women in their early twenties learning to use a laptop and a small electronics kit while a trainer guides them. Daylight, white walls, light teal accents, everyone focused and engaged. Candid, unposed, positive mood, 35mm lens, natural colours. No text, no logos, no watermark.
```

### `work-women` (portrait 3:4)
```
Candid photograph of two Indian women entrepreneurs in their thirties and forties, one wearing a magenta saree and one a mustard kurta, arranging their handmade organic food products on a neat stall table at a bright indoor business fair. They are smiling and talking with a customer just out of frame. Bright even daylight, clean background, vivid but natural colours. 35mm lens, shallow depth of field. No text, no readable labels, no logos, no watermark.
```

### `join-volunteers` (landscape 4:3)
```
Candid photograph of a group of young Indian volunteers, men and women in their twenties wearing plain white t-shirts, setting up chairs and a welcome table for a community event in a bright hall in Karnataka. Some carry boxes, two are laughing together. Morning daylight through high windows, light walls, cheerful energy. Documentary style, 28mm lens, natural colours. No text on shirts, no logos, no watermark.
```

### `project-bhavan` (landscape 16:10), concept visual
```
Architectural concept visualisation of a modern four-storey community building in Bengaluru, India, called a Bhavan: clean white and warm sandstone facade with vertical jali screen panels, a wide glass entrance lobby, a landscaped forecourt with neem trees and seating, a library visible through tall windows on the ground floor, and a rooftop garden. Small groups of students and families walking in. Bright clear morning, soft blue sky, photorealistic architectural rendering, eye-level view, natural light. No text, no signage, no logos, no watermark.
```

### `project-village` (landscape 16:10), concept visual
```
Photorealistic architectural concept rendering of a peaceful senior citizen wellness village beside the Cauvery river in Karnataka, India: single-storey cottages with terracotta-tiled sloping roofs and white walls, wide shaded verandas, accessible paved walking paths, lush green gardens with coconut palms and flowering bougainvillea, a central community hall and the river visible in the background. A few elderly residents walking and chatting on a bench. Bright warm morning light, calm and hopeful mood. No text, no signage, no logos, no watermark.
```

---

## C. Share image (optional)

`frontend/public/og.jpg` is used when the site is shared on WhatsApp or social media. It is the SITEO logo for now. For a better one, make a 1200 x 630 image: the SITEO logo on a white background with the line "Education, trade and community for Seervi families everywhere".
