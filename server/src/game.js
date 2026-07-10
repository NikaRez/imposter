// Core game logic & in-memory room store for Imposter.
// No database — rooms live in memory and disappear when empty.

import { pickWord } from "./words.js";

/** @typedef {'lobby'|'reveal'|'clues'|'voting'|'guess'|'results'} Phase */

const rooms = new Map(); // roomCode -> room

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 10;
const DEFAULT_ROUNDS = 2;

// ---------- helpers ----------

function makeRoomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // no I/O to avoid confusion
  let code;
  do {
    code = Array.from({ length: 4 }, () =>
      letters[Math.floor(Math.random() * letters.length)]
    ).join("");
  } while (rooms.has(code));
  return code;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalize(s) {
  return (s || "").trim().toLowerCase().replace(/\s+/g, " ");
}

// ---------- room lifecycle ----------

export function createRoom(hostSocketId, name) {
  const code = makeRoomCode();
  const room = {
    code,
    hostId: hostSocketId,
    phase: /** @type {Phase} */ ("lobby"),
    players: [],
    language: "en", // word-bank language (host-controlled, shared by the room)
    totalRounds: DEFAULT_ROUNDS,
    round: 1,
    word: null,
    category: null,
    imposterId: null,
    turnOrder: [],
    currentTurnIndex: 0,
    clues: [], // { playerId, round, word }
    votes: {}, // voterId -> suspectId
    imposterGuess: null,
    results: null,
  };
  rooms.set(code, room);
  addPlayer(room, hostSocketId, name);
  return room;
}

export function getRoom(code) {
  return rooms.get((code || "").toUpperCase());
}

function addPlayer(room, socketId, name) {
  room.players.push({
    id: socketId,
    name: name?.trim() || "Player",
    score: 0,
    connected: true,
  });
}

export function joinRoom(code, socketId, name) {
  const room = getRoom(code);
  if (!room) return { error: "Room not found." };
  if (room.phase !== "lobby") return { error: "Game already in progress." };
  if (room.players.length >= MAX_PLAYERS) return { error: "Room is full." };
  addPlayer(room, socketId, name);
  return { room };
}

// Clears all round-specific state and drops the room back to the lobby.
// Scores are preserved.
function resetToLobby(room) {
  room.phase = "lobby";
  room.round = 1;
  room.word = null;
  room.category = null;
  room.imposterId = null;
  room.turnOrder = [];
  room.currentTurnIndex = 0;
  room.clues = [];
  room.votes = {};
  room.imposterGuess = null;
  room.results = null;
}

export function removePlayer(socketId) {
  for (const room of rooms.values()) {
    const idx = room.players.findIndex((p) => p.id === socketId);
    if (idx === -1) continue;

    const wasImposter = room.imposterId === socketId;
    const wasMidGame = room.phase !== "lobby";
    room.players.splice(idx, 1);

    if (room.players.length === 0) {
      rooms.delete(room.code);
      return { roomGone: true, code: room.code };
    }
    // reassign host if needed
    if (room.hostId === socketId) {
      room.hostId = room.players[0].id;
    }
    // if the leaver was in the turn order, keep things sane
    room.turnOrder = room.turnOrder.filter((id) => id !== socketId);
    if (room.currentTurnIndex >= room.turnOrder.length) {
      room.currentTurnIndex = 0;
    }
    delete room.votes[socketId];

    // Interrupt an in-progress game if it can no longer continue fairly:
    // either too few players remain, or the imposter themselves left.
    if (wasMidGame && room.players.length < MIN_PLAYERS) {
      resetToLobby(room);
      return { room, interrupted: "not-enough" };
    }
    if (wasMidGame && wasImposter) {
      resetToLobby(room);
      return { room, interrupted: "imposter-left" };
    }

    return { room };
  }
  return {};
}

// ---------- game flow ----------

export function startGame(room, socketId) {
  if (room.hostId !== socketId) return { error: "Only the host can start." };
  if (room.phase !== "lobby") return { error: "Game already started." };
  if (room.players.length < MIN_PLAYERS)
    return { error: `Need at least ${MIN_PLAYERS} players.` };

  assignRound(room);
  room.phase = "reveal";
  return { room };
}

// Sets up a fresh round (roles, word, turn order). Scores are preserved.
function assignRound(room) {
  const { category, word } = pickWord(room.language);
  room.word = word;
  room.category = category;
  room.round = 1;
  room.clues = [];
  room.votes = {};
  room.imposterGuess = null;
  room.results = null;
  room.currentTurnIndex = 0;

  const ids = room.players.map((p) => p.id);
  room.imposterId = ids[Math.floor(Math.random() * ids.length)];
  room.turnOrder = shuffle(ids);
}

export function beginClues(room, socketId) {
  if (room.hostId !== socketId) return { error: "Only the host can do that." };
  if (room.phase !== "reveal") return { error: "Not ready for clues." };
  room.phase = "clues";
  return { room };
}

export function submitClue(room, socketId, word) {
  if (room.phase !== "clues") return { error: "Not in clue phase." };
  const currentId = room.turnOrder[room.currentTurnIndex];
  if (currentId !== socketId) return { error: "It's not your turn." };
  const clean = (word || "").trim();
  if (!clean) return { error: "Clue can't be empty." };
  if (clean.split(/\s+/).length > 1) return { error: "One word only." };

  room.clues.push({ playerId: socketId, round: room.round, word: clean });
  advanceTurn(room);
  return { room };
}

export function skipTurn(room, socketId) {
  if (room.hostId !== socketId) return { error: "Only the host can skip." };
  if (room.phase !== "clues") return { error: "Not in clue phase." };
  const currentId = room.turnOrder[room.currentTurnIndex];
  room.clues.push({ playerId: currentId, round: room.round, word: "—" });
  advanceTurn(room);
  return { room };
}

function advanceTurn(room) {
  room.currentTurnIndex += 1;
  if (room.currentTurnIndex >= room.turnOrder.length) {
    // end of a round
    if (room.round < room.totalRounds) {
      room.round += 1;
      room.currentTurnIndex = 0;
    } else {
      room.phase = "voting";
    }
  }
}

export function submitVote(room, socketId, suspectId) {
  if (room.phase !== "voting") return { error: "Not in voting phase." };
  if (suspectId === socketId) return { error: "You can't vote for yourself." };
  if (!room.players.some((p) => p.id === suspectId))
    return { error: "Unknown player." };

  room.votes[socketId] = suspectId;

  // once everyone has voted, move on
  if (Object.keys(room.votes).length >= room.players.length) {
    room.phase = "guess";
  }
  return { room };
}

export function submitGuess(room, socketId, guess) {
  if (room.phase !== "guess") return { error: "Not in guess phase." };
  if (socketId !== room.imposterId)
    return { error: "Only the imposter guesses." };
  room.imposterGuess = (guess || "").trim();
  finishRound(room);
  return { room };
}

// Tally votes, award points, build the results payload.
function finishRound(room) {
  // count votes per suspect
  const tally = {};
  for (const suspectId of Object.values(room.votes)) {
    tally[suspectId] = (tally[suspectId] || 0) + 1;
  }
  const maxVotes = Math.max(0, ...Object.values(tally));
  const topVoted = Object.keys(tally).filter((id) => tally[id] === maxVotes);
  // ties count as "caught" — the imposter must be clearly the most-suspected to survive
  const imposterCaught = maxVotes > 0 && topVoted.includes(room.imposterId);

  const deltas = {};
  for (const p of room.players) deltas[p.id] = 0;

  // +1 for every innocent who correctly fingered the imposter
  for (const [voterId, suspectId] of Object.entries(room.votes)) {
    if (voterId !== room.imposterId && suspectId === room.imposterId) {
      deltas[voterId] += 1;
    }
  }

  // +3 if the imposter slipped through
  if (!imposterCaught) deltas[room.imposterId] += 3;

  // +1 bonus if the imposter figured out the secret word
  const guessedCorrectly =
    normalize(room.imposterGuess) === normalize(room.word);
  if (guessedCorrectly) deltas[room.imposterId] += 1;

  for (const p of room.players) p.score += deltas[p.id] || 0;

  room.results = {
    imposterId: room.imposterId,
    word: room.word,
    category: room.category,
    tally,
    votes: { ...room.votes }, // voterId -> suspectId, revealed to everyone
    imposterCaught,
    imposterGuess: room.imposterGuess,
    guessedCorrectly,
    deltas,
  };
  room.phase = "results";
}

export function playAgain(room, socketId) {
  if (room.hostId !== socketId) return { error: "Only the host can do that." };
  if (room.phase !== "results") return { error: "Round isn't finished." };
  assignRound(room);
  room.phase = "reveal";
  return { room };
}

export function backToLobby(room, socketId) {
  if (room.hostId !== socketId) return { error: "Only the host can do that." };
  room.phase = "lobby";
  room.results = null;
  return { room };
}

export function setRounds(room, socketId, rounds) {
  if (room.hostId !== socketId) return { error: "Only the host can do that." };
  if (room.phase !== "lobby") return { error: "Change rounds in the lobby." };
  const n = parseInt(rounds, 10);
  if (n >= 1 && n <= 5) room.totalRounds = n;
  return { room };
}

export function setLanguage(room, socketId, language) {
  if (room.hostId !== socketId) return { error: "Only the host can do that." };
  if (room.phase !== "lobby") return { error: "Change the language in the lobby." };
  if (language === "en" || language === "de") room.language = language;
  return { room };
}

// ---------- serialization ----------

// Build the view of the room for a specific player (hides secrets).
export function stateFor(room, socketId) {
  const isResults = room.phase === "results";
  const me = room.players.find((p) => p.id === socketId);
  const isImposter = socketId === room.imposterId;

  const cluesByRound = (n) =>
    room.clues
      .filter((c) => c.round === n)
      .map((c) => ({
        playerId: c.playerId,
        playerName:
          room.players.find((p) => p.id === c.playerId)?.name || "?",
        word: c.word,
      }));

  const rounds = [];
  for (let r = 1; r <= room.totalRounds; r++) rounds.push(cluesByRound(r));

  const submittedThisRound = new Set(
    room.clues.filter((c) => c.round === room.round).map((c) => c.playerId)
  );

  return {
    code: room.code,
    phase: room.phase,
    language: room.language,
    totalRounds: room.totalRounds,
    round: room.round,
    category: room.phase === "lobby" ? null : room.category,
    hostId: room.hostId,
    currentTurnPlayerId:
      room.phase === "clues" ? room.turnOrder[room.currentTurnIndex] : null,
    minPlayers: MIN_PLAYERS,
    maxPlayers: MAX_PLAYERS,
    you: {
      id: socketId,
      name: me?.name,
      isHost: room.hostId === socketId,
      role: room.phase === "lobby" ? null : isImposter ? "imposter" : "innocent",
      // only innocents learn the secret word
      word:
        room.phase === "lobby" || isImposter ? null : room.word,
      isImposter,
      hasVoted: socketId in room.votes,
    },
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      score: p.score,
      connected: p.connected,
      isHost: room.hostId === p.id,
      submittedThisRound: submittedThisRound.has(p.id),
      hasVoted: p.id in room.votes,
    })),
    rounds, // array of arrays of clues, indexed by round-1
    // results are revealed to everyone once the round ends
    results: isResults ? room.results : null,
  };
}
