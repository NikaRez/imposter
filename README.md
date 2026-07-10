# 🕵️ Imposter

A real-time multiplayer browser party game. One player is the imposter who
doesn't know the secret word — everyone gives one-word clues, then votes.

- **Frontend:** React + Vite
- **Backend:** Node + Express + Socket.IO (in-memory rooms, no database)
- Deploys as a **single service**: the server serves the built client.

## How to play

1. Someone creates a room and shares the 4-letter code.
2. Friends join with the code (3–10 players).
3. Everyone gets a secret **word** — except the imposter, who only sees the **category**.
4. On your turn, type **one word** hinting at the secret word (don't be too obvious!).
5. After the configured number of rounds, everyone votes on the imposter.
6. The imposter gets a last guess at the word for a bonus point. Scores are revealed.

### Scoring

- Innocent who correctly votes the imposter: **+1**
- Imposter who avoids being the most-voted player: **+3**
- Imposter who guesses the secret word: **+1** bonus

(Tune these in `server/src/game.js` → `finishRound`.)

## Run locally

```bash
npm install        # installs root + server + client deps
npm run dev         # server on :3001, client on :5173
```

Open http://localhost:5173. To test multiplayer on one machine, open several
browser tabs / windows (incognito works too).

## Run a production build locally

```bash
npm run build                 # builds client → client/dist
NODE_ENV=production npm start  # serves everything on :3001
```

Then open http://localhost:3001.

## Deploy (single service)

The server serves the built client, so any Node host works. Generic recipe:

- **Build command:** `npm install && npm run build`
- **Start command:** `NODE_ENV=production npm start`
- **Env:** set `NODE_ENV=production`; the host's `PORT` is read automatically.

Make sure the host supports **WebSockets** (Railway, Render, Fly.io, and most
VPS setups do). That's required for real-time play.

## Add more words

Edit `server/src/words.js` — add categories and words to `WORD_BANK`.
