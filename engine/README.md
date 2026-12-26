# Islamic Stories video engine

Makes 9:16 "In this town" style story videos: Three.js 3D scenes rendered headless, Kokoro TTS narration, karaoke captions, cover and end card.

## Layout (scripts assume these paths under /home/claude/)
| Repo path | Copy to | What |
|---|---|---|
| engine/template/index.html, rec.mjs | v5/ | Page template (renderer, characters, faces, desert scenes, captions) and frame recorder (puppeteer-core) |
| engine/themes/*.js | themes/ | City themes: common, medina, coast, city, brick, tropical, snow, night, autumn |
| engine/gen/scenes.js | gen/ | Generic scene system driven by script.tsv scene specs |
| engine/eps/build.py, render.sh | eps/ | Build an episode page plus timeline, then render to mp4 |
| engine/tts3.py | ./ | Narration: Kokoro am_michael+am_puck blend, emphasis (^), hook segments (!... ||) |
| engine/eps/ep05/ | eps/ep05/ | Example episode: script.tsv + ep.json |

## Setup
- `npm i three puppeteer-core` in v/ (symlinked as node_modules by build.py); Chrome at /usr/bin/google-chrome
- `pip install --break-system-packages kokoro-onnx soundfile`; put kokoro-v1.0.onnx and voices-v1.0.bin (GitHub releases of thewh1teagle/kokoro-onnx) in v/kk/
- ffmpeg

## Make an episode
1. Write eps/epXX/script.tsv: `scene<TAB>style<TAB>text`. Style is normal, hype, story or drama. In text, `/` splits phrases, `^` stresses a phrase, and `!hook || rest` makes the hook louder.
   Scene specs: `wide`, `wide:air`, `solo:<actor>:<action>:<med|close|low>[:pop=TEXT][:prop=bag]`, `duo:<a>:<b>:<actA>:<actB>`, `group:<a,b,c>:<action>[:extras]`, `hero:<talk|close|calm|confused|wave>`, `stare`, `sky`, `sky:2`.
   Actors: hero, yusuf, bilal, kid1, kid2, shopK, mom, neighbor, ex0, ex1, mailman.
   Actions: walk, talk, lie, frown, rage, shrug, wave, salam, happy, cheer, think, confused, ignore, phone, calm, sit, eat, toss, carry, knock, give, build, crash, rebuild, handshake.
2. Write eps/epXX/ep.json: theme, round (rounded avatars), port, cover_html, cover {actors, cam}, end_html, optional override (sky colours).
3. `cd epXX && python3 ../../tts3.py script.tsv .` (aim for 52–56 s of narration).
4. `python3 build.py epXX`, then `sh render.sh epXX "Title"` (about 6 min on 2 cores).
