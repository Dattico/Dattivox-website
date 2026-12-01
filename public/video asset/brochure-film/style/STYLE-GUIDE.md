# Dattivox Grey to Colour

The visual style for the Dattivox brochure film and everything built around it: the brochure's video, the website demo and the social cuts. One idea carries all of them: **the phone chaos is an old black-and-white film; the violet curve sweeps in, and the same person is in colour, calm.** We sell peace and quiet, never the system: no screens, no robots, no "AI" on screen.

- Animatic (60 s, all seven scenes, with score): https://claude.ai/artifact/2UuX5C2nBZGEAhVj85eycs
- Style frames, direction D: https://claude.ai/artifact/Xh5TfVj5yY8nQRuqW8qD3d
- Tagline: **Every caller gets an answer.** (FR *Chaque appel trouve une réponse.* · NL *Elke beller krijgt een antwoord.*; translations to be checked by native speakers)

## The two worlds

| | Film (before) | Colour (after) |
|---|---|---|
| Theme | `film` | `colour` |
| Photos | grayscale, contrast up, a touch of sepia, blur 2–14px | full colour, sharp, white sticker outline |
| Texture | grain (12 fps), gentle flicker (under 3 per second, never a flash), gate weave ±2px, slow vertical scratches, dust, vignette | light grain only, no vignette |
| Words | **intertitle cards**: dark card, double silver border, `intertitle` style (Playfair Display) | **paper strips**: `caption-strip`, white or `violet`, taped, slightly rotated |
| Doodles | silver, as if scratched into the film: ring arcs, stress swirl, sweat drops, lightning, "ring!" | `violet` marker: steam, sparkles, check marks, strike-through, underline |
| Music | a jittery upright piano with an oompah left hand | marimba, round bass, a light kit; ends on a warm electric-piano chord |

**The turn** is the brochure's page 4 brought to life: the violet curve (`M760 1080 C1030 700 1290 250 1740 0` on a 1920×1080 stage) sweeps in from the right over about 1.8 s, overshoots a little and settles. Behind it: colour and focus. In front of it: the old film, losing its grain and vignette. A white line (`paper`) and a thin `lilac` line trace its edge.

## Collage kit

- **Cut-out photo**: the brochure's transparent cutouts, outlined in `paper` (four 5px drop-shadows) plus one soft shadow.
- **Torn paper**: a rectangle with a ragged edge (±7px every 38px), `paper` or `lilac`, behind a photo.
- **Tape**: 130×40px, `ground` at 72%, rotated 3–24°.
- **Polaroid**: `paper` frame, 22px sides and 86px bottom, a `doodle` caption in `violet`.
- **Doodles boil**: every hand-drawn mark cycles three tiny poses at 12 fps (±1.6px, ±0.7°). Strokes draw on with a dash offset; pops use an overshoot ease (1.6–1.8).
- **Cartoon beats**: things jolt when the phone rings, paper peels off with a scribbled "rrrip!" and falls with gravity, sticky notes slap down.

## The cast and photos

One woman, the same in every shot, as in the brochure. Repo paths (`apps/web/public/offer-assets/`):

| File | Use |
|---|---|
| `woman-overwhelmed.webp` | Before: a phone at each ear. Always film-grey. |
| `woman-happy.webp` | After: smiling. The turn and the end card. |
| `woman-coffee.webp` | Quiet: a calm sip. |
| `reception-queue.jpg` | The queue: grey pan in the before; torn away in "Shorter lines". |
| `baked/p4-scene.jpg` | The brochure's own grey-to-colour still, for posters and thumbnails. |

Never change a face or body: only crop, move, grade, blur and outline. Keep doodles beside faces, never over them. If the photos are AI-generated, label them as such in the final film where EU AI Act transparency rules require it.

## Film script (60 s, 16:9, captions in EN, FR and NL)

| Time | Scene | Picture | On screen (EN / FR / NL) |
|---|---|---|---|
| 0:00–0:09 | Monday, 9:00 | Old film. She jolts at every ring, scratched ring arcs, swirl, sweat drops, "ring!" | Intertitle: *Monday, 9:00.* / *Lundi, 9h00.* / *Maandag, 9:00.* |
| 0:09–0:17 | Still waiting | Grey pan along the queue; scratched counter climbs to "12 missed" and is circled | Intertitle: *Somewhere, someone is still waiting.* / *Quelque part, quelqu'un attend encore.* / *Ergens wacht iemand nog steeds.* |
| 0:17–0:26 | The turn | The violet curve sweeps; grain falls away; she is in colour, smiling; sparkles | *Now every call is answered.* / *Désormais, chaque appel reçoit une réponse.* / *Nu wordt elke oproep beantwoord.* |
| 0:26–0:38 | Quiet | Coffee, doodled steam, polaroid of the calm desk, "call back" struck through, "done" | *Fewer calls.* / *Moins d'appels.* / *Minder oproepen.* — *Every caller helped.* / *Chaque appelant est aidé.* / *Elke beller geholpen.* |
| 0:38–0:46 | Shorter lines | The queue tears off both sides of the photo and falls; the desk stays | *Shorter lines.* / *Moins d'attente.* / *Kortere wachtrijen.* |
| 0:46–0:52 | After hours | Doodled desk phone at night rings twice, violet glow, a speech bubble | Bubble (and the one spoken line): *Good evening, how can I help?* — *Even after hours.* / *Même en dehors des heures.* / *Ook na de openingsuren.* |
| 0:52–1:00 | End card | Lilac to violet to deep, the curve, her smile | *Every caller gets an answer.* · dattivox · *Book a short call* / *Réserver un court appel* / *Plan een kort gesprek* |

The only voice is the night-scene line, spoken by Dattivox's real voice (Amazon Nova Sonic speaks English and French; Dutch needs the engine Dattivox uses for Flemish today). Cut-downs: 20 s (scenes 1, 3 and the end card) for LinkedIn; a 3-second loop of the turn for e-mail signatures.

## Bringing the photos to life (image-to-video)

Start every clip from the still itself, so the cast stays the same. Grade black and white in post, not in the prompt.

1. **Overwhelmed**: "She holds two corded phones, glances left then right, flinches as one rings, loose strands of hair move. Slow push-in. Keep her face and identity exactly the same. 6 seconds."
2. **Happy**: "Same woman in a soft violet studio, turns slightly to camera and smiles, her hair settles, gentle breathing. Static camera. 6 seconds."
3. **Coffee**: "She lifts the mug and takes a calm sip, her eyes smile, faint steam. Static camera. 6 seconds."
4. **Queue**: "Slow sideways dolly along a reception queue; people shift their weight; the receptionist is on the phone. 6 seconds."

Tools: Amazon Nova Reel on Bedrock (same AWS stack; needs a 1280×720 start frame, so composite each cutout on its background first), or Runway, Kling or Luma. Check each tool's commercial terms.

## On the website

- Hero: the turn. Show `p4-scene.jpg` or a still of the turn, then play the film on click (no autoplay), captions on.
- Scroll effect: a photo enters with `filter: grayscale(1) blur(8px)` and moves to `filter: none` as it reaches the middle of the screen; the curve's `clip-path: path(...)` reveals the colour layer.
- Sections can use the two themes: problem sections in `film`, solution sections in `colour`.
- Buttons: `violet` pill, `radius-pill`, white text. Strips and doodles sparingly: one per section.

## Never

- Screens, dashboards, chat bubbles of an AI, waveforms, robots, the word AI.
- Fewer staff: the calm is for the team, not instead of it.
- Customer names, statistics, prices or competitor names in the film.
- A flash or flicker faster than three times a second.
- A doodle over a face.
