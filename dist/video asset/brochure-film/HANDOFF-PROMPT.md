# Handoff: the Dattivox brochure film, for the website

Paste everything below the line into the other Claude session, together with this folder (`brochure-film/`).

---

I'm handing you a finished creative direction and an animatic for a Dattivox explainer film. It was made for the prospect brochure, and now I want to reuse the film and its style on our main website. Everything you need is in the `brochure-film/` folder I've attached. Read `style/STYLE-GUIDE.md` first: it is the source of truth.

## What Dattivox is (for context)

Dattivox, made by Dattico (Brussels), answers a business's phone calls in Dutch, French, English and German, books appointments, transfers to the right person with context, and logs every call. It is EU-hosted (AWS Frankfurt). **We do not sell an AI system; we sell peace and quiet**: fewer calls interrupting the team, shorter lines, every caller helped. The film never shows screens, dashboards, chat bubbles, waveforms, robots or the word "AI", never suggests fewer staff, and names no customers, statistics or prices.

## The idea: "Grey to Colour"

The phone chaos (the before) is an **old black-and-white silent film**: grain, a gentle flicker, a slight frame sway, scratches, dust, a vignette, intertitle cards (Playfair Display), and cartoon doodles that look scratched into the film. Then the brochure's **violet curve** sweeps across, and the **same woman** is shown in colour, calm, as a mixed-media collage: her photo cutout with a white sticker outline, torn paper, tape, white and violet caption strips (Montserrat 900) and violet marker doodles (Caveat) that "boil" at 12 fps. This mirrors page 4 of the brochure (`assets/p4-scene.jpg`): grey and blurred on the left, sharp and in colour on violet on the right.

**Tagline:** Every caller gets an answer. (FR *Chaque appel trouve une réponse.* · NL *Elke beller krijgt een antwoord.*; to be checked by native speakers.)

## The film (60 s, 16:9): script

| Time | Scene | What happens | On screen |
|---|---|---|---|
| 0:00–0:09 | Monday, 9:00 | Old B&W film: she holds a phone to each ear and jolts at every ring; scratched ring arcs, swirl, sweat drops, "ring!" | Intertitle "Monday, 9:00." |
| 0:09–0:17 | Still waiting | Grey pan along the queue at the counter; a scratched counter climbs to "12 missed" | Intertitle "Somewhere, someone is still waiting." |
| 0:17–0:26 | The turn | The violet curve sweeps in, grain and vignette fall away, she is in colour and smiling, sparkles | "Now every call is answered." |
| 0:26–0:38 | Quiet | Coffee with doodled steam, a taped polaroid of the calm desk, "call back" struck through with "done" | "Fewer calls." "Every caller helped." |
| 0:38–0:46 | Shorter lines | The queue tears off both sides of the photo ("rrrip!") and falls; the desk stays | "Shorter lines." |
| 0:46–0:52 | After hours | A doodled desk phone at night rings twice, glows violet, a speech bubble | "Good evening, how can I help?" "Even after hours." |
| 0:52–1:00 | End card | Lilac to violet to deep gradient, the curve, her smile | "Every caller gets an answer." · dattivox · "Book a short call" |

FR and NL captions for every line are in `style/STYLE-GUIDE.md`. Sound: a jittery upright piano for the B&W half, then marimba, round bass and a light kit, ending on a warm electric-piano chord. The only voice is the night-scene line, meant to be Dattivox's real voice.

## What's in the folder

- `style/STYLE-GUIDE.md`: the full style guide: the two worlds (Film / Colour), the collage kit, motion rules, the script in EN/FR/NL, image-to-video prompts, how to use it on the website, and the never-list.
- `style/tokens.json`: colours with two themes, **colour** (after) and **film** (before); type (Montserrat, Playfair Display, Caveat, all on Google Fonts); spacing; radii. Brand: ink `#0F1336`, violet `#5B3FA8`, lilac `#C9B8F2`, deep `#4C2E76`, ground `#F4F1FA`, brochure ground `#E9E7EF`.
- `style/dattivox-video-concept.html`, `style/dattivox-video-style.html`: the earlier concept page and the research behind choosing illustration over filmed footage. Background only; the final direction is the photo collage above.
- `assets/`: the cast. One woman, the same in every shot (`woman-overwhelmed.webp`, `woman-happy.webp`, `woman-coffee.webp`, transparent cutouts), `reception-queue.jpg`, and the brochure's grey-to-colour still `p4-scene.jpg`. **Never alter her face or body**: only crop, move, grade, blur and outline, and never draw a doodle over a face.
- `brochure-film-animatic.mp4`: the 60 s animatic, if I've added it (exported from the Motion artifact below).
- `video-gen/`: making the photos really move (image-to-video with Luma Ray 2 on Amazon Bedrock). One test was **rejected**: the model spun her round and her face changed. `LUMA-BEDROCK.md` has the next attempt (her photo locked as first and last frame, small movement only) and the scripts.

## Links (private Claude artifacts; open them signed in as me)

- Animatic, 60 s with score: https://claude.ai/artifact/2UuX5C2nBZGEAhVj85eycs (Export, on its page, saves an MP4)
- Design system: https://claude.ai/artifact/MGVkm5kf9gXvERx3EGNgdA
- Style frames (direction D is the chosen one): https://claude.ai/artifact/Xh5TfVj5yY8nQRuqW8qD3d

## What I want on the website

Reuse the film and carry the same style into the site:

- **Hero:** the turn, as a still (`p4-scene.jpg` or a frame of the turn) with a play button. No autoplay, captions on.
- **Grey to colour on scroll:** photos enter with `filter: grayscale(1) blur(8px)` and clear to `filter: none` as they reach the middle of the screen. The violet curve (on a 1920×1080 stage: `M760 1080 C1030 700 1290 250 1740 0`) can reveal a colour layer with `clip-path: path(...)`.
- **Two themes:** problem sections use the `film` tokens, solution sections the `colour` tokens.
- **Kit, sparingly:** violet pill buttons with white text; at most one paper strip or doodle per section.
- Keep my existing site structure. Ask me before changing navigation or copy that isn't about this film.

## Still open

1. Real motion of the woman: the second Luma test (see `video-gen/LUMA-BEDROCK.md`) or Canva's video generator; then replace the stills in the animatic.
2. Native-speaker check of the FR and NL captions.
3. If the photos are AI-generated, label the final film where EU AI Act transparency rules require it.
4. In the brochure itself (a different app, BrewBuddy: `packages/shared/src/utils/brochureHtml.ts`), the video player on the cover isn't built yet.
