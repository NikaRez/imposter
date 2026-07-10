import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import {
  createRoom,
  joinRoom,
  getRoom,
  removePlayer,
  startGame,
  beginClues,
  submitClue,
  skipTurn,
  submitVote,
  submitGuess,
  playAgain,
  backToLobby,
  setRounds,
  setLanguage,
  stateFor,
} from "./game.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = process.env.PORT || 3001;
const isDev = process.env.NODE_ENV !== "production";

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: isDev ? "*" : false },
});

// Send every player in a room their personalized view of the state.
function broadcast(room) {
  if (!room) return;
  for (const player of room.players) {
    io.to(player.id).emit("state", stateFor(room, player.id));
  }
}

io.on("connection", (socket) => {
  // wraps a game action: handle error vs. broadcast updated state
  const handle = (result, ack) => {
    if (result?.error) {
      socket.emit("errorMsg", result.error);
      ack?.({ error: result.error });
      return null;
    }
    if (result?.room) {
      broadcast(result.room);
      ack?.({ ok: true });
      return result.room;
    }
    ack?.({ ok: true });
    return null;
  };

  socket.on("createRoom", ({ name }, ack) => {
    const room = createRoom(socket.id, name);
    socket.join(room.code);
    socket.data.code = room.code;
    ack?.({ ok: true, code: room.code, playerId: socket.id });
    broadcast(room);
  });

  socket.on("joinRoom", ({ code, name }, ack) => {
    const result = joinRoom(code, socket.id, name);
    if (result.error) {
      ack?.({ error: result.error });
      return;
    }
    socket.join(result.room.code);
    socket.data.code = result.room.code;
    ack?.({ ok: true, code: result.room.code, playerId: socket.id });
    broadcast(result.room);
  });

  const withRoom = (fn) => (payload, ack) => {
    const room = getRoom(socket.data.code);
    if (!room) {
      socket.emit("errorMsg", "Room no longer exists.");
      ack?.({ error: "Room no longer exists." });
      return;
    }
    handle(fn(room, socket.id, payload), ack);
  };

  socket.on("startGame", withRoom((room, id) => startGame(room, id)));
  socket.on("beginClues", withRoom((room, id) => beginClues(room, id)));
  socket.on("submitClue", withRoom((room, id, p) => submitClue(room, id, p?.word)));
  socket.on("skipTurn", withRoom((room, id) => skipTurn(room, id)));
  socket.on("submitVote", withRoom((room, id, p) => submitVote(room, id, p?.suspectId)));
  socket.on("submitGuess", withRoom((room, id, p) => submitGuess(room, id, p?.guess)));
  socket.on("playAgain", withRoom((room, id) => playAgain(room, id)));
  socket.on("backToLobby", withRoom((room, id) => backToLobby(room, id)));
  socket.on("setRounds", withRoom((room, id, p) => setRounds(room, id, p?.rounds)));
  socket.on("setLanguage", withRoom((room, id, p) => setLanguage(room, id, p?.language)));

  socket.on("disconnect", () => {
    const { room, roomGone, interrupted } = removePlayer(socket.id);
    if (room && !roomGone) {
      if (interrupted === "not-enough") {
        io.to(room.code).emit("notice", "notice.notEnough");
      } else if (interrupted === "imposter-left") {
        io.to(room.code).emit("notice", "notice.imposterLeft");
      }
      broadcast(room);
    }
  });
});

app.get("/health", (_req, res) => res.json({ ok: true }));

// In production, serve the built React client from the same server.
// Registered last so the SPA catch-all doesn't shadow API routes like /health.
if (!isDev) {
  const clientDist = path.resolve(__dirname, "../../client/dist");
  app.use(express.static(clientDist));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

httpServer.listen(PORT, () => {
  console.log(`Imposter server listening on http://localhost:${PORT}`);
});
