# Making the photos move: Luma Ray 2 on Amazon Bedrock

Status on 2026-11-30: one test done, **rejected** (see `tests/`). The next step is a second test with the start and end frames locked.

## Where it runs

- AWS account 767397896578 (`AWS_PROFILE=brewbuddy`), region **us-west-2**: the only region where this account lists a video model (`luma.ray-v2:0`). Nova Reel is not available in this account.
- Output bucket: `s3://brewbuddy-film-gen-767397896578/` (private, created for this; delete it when done).
- Cost: about $0.75 per second at 540p, about $1.50 per second at 720p. Check the current Bedrock price. A 5 s draft is about $4.

## Test 1 (rejected)

Start frame only (`start-happy.jpg`), prompt "smiles, turns her head slightly". Luma spun her round: by 1.7 s she has her back to the camera, and at 5 s her face is a **different woman**. Only the first second is usable.

## Test 2 (next)

Give her photo as **both** `frame0` and `frame1`, so the clip must return to her real face, and ask for small movement only.

```bash
export AWS_PROFILE=brewbuddy AWS_REGION=us-west-2
python3 make_start_frame.py ../assets/woman-happy.webp start-happy.jpg
python3 - <<'EOF'
import base64, json
img = {"type": "image", "source": {"type": "base64", "media_type": "image/jpeg",
       "data": base64.b64encode(open("start-happy.jpg", "rb").read()).decode()}}
json.dump({
  "prompt": "The same woman stays facing the camera the whole time. She smiles warmly, blinks, breathes gently, a few strands of hair move. She does not turn around or move her body. Locked-off camera, soft studio light.",
  "aspect_ratio": "16:9", "loop": False, "duration": "5s", "resolution": "540p",
  "keyframes": {"frame0": img, "frame1": img}
}, open("input.json", "w"))
EOF
aws bedrock-runtime start-async-invoke --model-id luma.ray-v2:0 \
  --model-input file://input.json \
  --output-data-config '{"s3OutputDataConfig":{"s3Uri":"s3://brewbuddy-film-gen-767397896578/happy-test-2/"}}'
# then: aws bedrock-runtime get-async-invoke --invocation-arn <arn>   (Completed after a few minutes)
# then: aws s3 cp --recursive s3://brewbuddy-film-gen-767397896578/happy-test-2/ tests/
```

Check the result before using it: `swift frames.swift <clip.mp4> <folder>` saves frames at 0%, 33%, 66% and 98%. Her face must match the brochure photo in every frame.

## The other shots, once the method works

| Shot | Start frame | Prompt (small movement only) |
|---|---|---|
| Overwhelmed | `make_start_frame.py ../assets/woman-overwhelmed.webp start-overwhelmed.jpg --grey` | "She holds both phones, glances left then right and flinches slightly. Same pose at the end." Hands and phone cords are the riskiest part: expect retries. Grade black and white afterwards. |
| Coffee | `woman-coffee.webp` | "She takes a calm sip, her eyes smile, faint steam." |
| Queue | `reception-queue.jpg` (already 16:9: resize to 1280x720) | "Very slow sideways camera move; people shift their weight." |

Alternatives: Canva's video generator (connected in claude.ai; uses the Canva AI limit, no AWS cost), or Runway, Kling or Luma's own app. Check commercial terms.
