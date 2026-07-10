import { createContext, useContext, useMemo, useState } from "react";

// ---- translation strings ----
// {placeholders} are filled by the t() helper's second argument.
export const STRINGS = {
  en: {
    "lang.name": "English",
    "conn.online": "online",
    "conn.offline": "reconnecting…",
    "streamer.label": "Streamer",
    "streamer.on": "ON",
    "streamer.off": "OFF",
    "ui.language": "Language",

    "home.tagline":
      "One of you is faking it. Drop a one-word clue, sniff out the imposter — but don't give the secret word away.",
    "home.yourName": "Your name",
    "home.namePlaceholder": "e.g. Sam",
    "home.createRoom": "Create a room",
    "home.joinWithCode": "Join with a code",
    "home.roomCode": "Room code",
    "home.roomCodeHidden": "Room code 🙈 (hidden for streaming)",
    "home.joinRoom": "Join room",
    "home.back": "← Back",
    "home.howTo": "How to play",
    "home.rule1.a": "Everyone gets a secret",
    "home.rule1.word": "word",
    "home.rule1.b": "— except the imposter, who only sees the",
    "home.rule1.category": "category",
    "home.rule2.a": "On your turn, type",
    "home.rule2.oneWord": "one word",
    "home.rule2.b": "that hints at the secret word without being too obvious.",
    "home.rule3": "After a couple of rounds of clues, everyone votes on who the imposter is.",
    "home.rule4":
      "Innocents score by catching the imposter. The imposter scores by blending in — and earns a bonus for guessing the secret word.",

    "room.label": "Room",
    "room.round": "Round {round}/{total}",
    "room.leave": "Leave",

    "lobby.title": "Lobby",
    "lobby.desc": "Share the room code with your friends so they can join.",
    "lobby.copyHint": "tap to copy",
    "lobby.copyHintStreamer": "hidden for streaming — tap to copy",
    "lobby.rounds": "Clue rounds",
    "lobby.wordLanguage": "Word language",
    "lobby.start": "Start game",
    "lobby.waitingPlayers": "Waiting for players ({count}/{min})",
    "lobby.waitingHost": "Waiting for the host to start…",

    "reveal.yourRole": "Your secret role",
    "reveal.imposterTitle": "😈 You're the IMPOSTER",
    "reveal.imposterDesc":
      "You don't know the secret word — only the category. Blend in with your clues and try to figure out the word.",
    "reveal.innocentTitle": "🙂 You're INNOCENT",
    "reveal.yourWordIs": "Your secret word is:",
    "reveal.category": "Category: {category}",
    "reveal.startClues": "Start clue round",
    "reveal.memorize": "Memorize it! Waiting for host to begin…",

    "clues.category": "Category: {category}",
    "clues.word": "Word:",
    "clues.youImposter": "You're the imposter 😈",
    "clues.round": "Round {n}",
    "clues.yourTurn": "Your turn — give a one-word clue",
    "clues.submit": "Submit",
    "clues.placeholder": "one word…",
    "clues.imposterHint":
      "You don't know the word — bluff something that fits the category.",
    "clues.waiting": "Waiting for {name} to give a clue…",
    "clues.skip": "Skip {name}'s turn",

    "voting.title": "Who's the imposter?",
    "voting.desc": "Review the clues and vote. You can't change your vote.",
    "voting.locked": "Vote locked in. Waiting for everyone else…",

    "guess.votesIn": "Votes are in!",
    "guess.waitingImposter": "The imposter is taking one last guess at the secret word…",
    "guess.title": "😈 Last chance, imposter",
    "guess.desc": "Guess the secret word ({category}) for a bonus point. Use the clues.",
    "guess.placeholder": "the secret word…",
    "guess.lockIn": "Lock in guess",

    "results.caught": "🎉 Imposter caught!",
    "results.escaped": "😈 Imposter got away!",
    "results.theImposterWas": "The imposter was",
    "results.theWordWas": "The secret word was",
    "results.guessedPrefix": "Imposter guessed",
    "results.guessedRight": "correct! +1 bonus",
    "results.guessedWrong": "wrong.",
    "results.noGuess": "Imposter didn't guess a word.",
    "results.votes": "Votes",
    "results.whoVoted": "Who voted for whom",
    "results.votedFor": "voted for",
    "results.correct": "✓ found the imposter",
    "results.voteCount": "{count} vote",
    "results.voteCountPlural": "{count} votes",
    "results.imposterTag": "👈 imposter",
    "results.points": "Points this round",
    "results.playAgain": "Play another round",
    "results.backToLobby": "Back to lobby",
    "results.waitingHost": "Waiting for the host to start the next round…",

    "players.title": "Players ({count})",
    "players.choosing": "✍️ choosing…",
    "players.voted": "🗳️ voted",
    "players.you": "you",
    "players.host": "host",

    "notice.notEnough": "A player left — not enough players to continue. Back to the lobby.",
    "notice.imposterLeft": "The imposter left — round cancelled. Back to the lobby.",
  },

  de: {
    "lang.name": "Deutsch",
    "conn.online": "online",
    "conn.offline": "verbinde neu…",
    "streamer.label": "Streamer",
    "streamer.on": "AN",
    "streamer.off": "AUS",
    "ui.language": "Sprache",

    "home.tagline":
      "Einer von euch täuscht. Gib einen Ein-Wort-Hinweis, entlarve den Imposter — aber verrate das geheime Wort nicht.",
    "home.yourName": "Dein Name",
    "home.namePlaceholder": "z. B. Sam",
    "home.createRoom": "Raum erstellen",
    "home.joinWithCode": "Mit Code beitreten",
    "home.roomCode": "Raumcode",
    "home.roomCodeHidden": "Raumcode 🙈 (für Streaming versteckt)",
    "home.joinRoom": "Raum beitreten",
    "home.back": "← Zurück",
    "home.howTo": "Spielanleitung",
    "home.rule1.a": "Jeder bekommt ein geheimes",
    "home.rule1.word": "Wort",
    "home.rule1.b": "— außer dem Imposter, der nur die",
    "home.rule1.category": "Kategorie",
    "home.rule2.a": "Wenn du dran bist, tippe",
    "home.rule2.oneWord": "ein Wort",
    "home.rule2.b": "das auf das geheime Wort hindeutet, ohne zu offensichtlich zu sein.",
    "home.rule3": "Nach ein paar Hinweisrunden stimmen alle ab, wer der Imposter ist.",
    "home.rule4":
      "Unschuldige punkten, indem sie den Imposter entlarven. Der Imposter punktet, indem er unauffällig bleibt — und bekommt einen Bonus, wenn er das geheime Wort errät.",

    "room.label": "Raum",
    "room.round": "Runde {round}/{total}",
    "room.leave": "Verlassen",

    "lobby.title": "Lobby",
    "lobby.desc": "Teile den Raumcode mit deinen Freunden, damit sie beitreten können.",
    "lobby.copyHint": "zum Kopieren tippen",
    "lobby.copyHintStreamer": "für Streaming versteckt — zum Kopieren tippen",
    "lobby.rounds": "Hinweisrunden",
    "lobby.wordLanguage": "Wortsprache",
    "lobby.start": "Spiel starten",
    "lobby.waitingPlayers": "Warte auf Spieler ({count}/{min})",
    "lobby.waitingHost": "Warte auf den Host…",

    "reveal.yourRole": "Deine geheime Rolle",
    "reveal.imposterTitle": "😈 Du bist der IMPOSTER",
    "reveal.imposterDesc":
      "Du kennst das geheime Wort nicht — nur die Kategorie. Bleib mit deinen Hinweisen unauffällig und versuche, das Wort herauszufinden.",
    "reveal.innocentTitle": "🙂 Du bist UNSCHULDIG",
    "reveal.yourWordIs": "Dein geheimes Wort ist:",
    "reveal.category": "Kategorie: {category}",
    "reveal.startClues": "Hinweisrunde starten",
    "reveal.memorize": "Merk es dir! Warte, bis der Host beginnt…",

    "clues.category": "Kategorie: {category}",
    "clues.word": "Wort:",
    "clues.youImposter": "Du bist der Imposter 😈",
    "clues.round": "Runde {n}",
    "clues.yourTurn": "Du bist dran — gib einen Ein-Wort-Hinweis",
    "clues.submit": "Senden",
    "clues.placeholder": "ein Wort…",
    "clues.imposterHint":
      "Du kennst das Wort nicht — bluffe etwas, das zur Kategorie passt.",
    "clues.waiting": "Warte auf einen Hinweis von {name}…",
    "clues.skip": "{name} überspringen",

    "voting.title": "Wer ist der Imposter?",
    "voting.desc": "Sieh dir die Hinweise an und stimme ab. Du kannst deine Stimme nicht ändern.",
    "voting.locked": "Stimme abgegeben. Warte auf die anderen…",

    "guess.votesIn": "Die Stimmen sind da!",
    "guess.waitingImposter": "Der Imposter rät ein letztes Mal das geheime Wort…",
    "guess.title": "😈 Letzte Chance, Imposter",
    "guess.desc": "Errate das geheime Wort ({category}) für einen Bonuspunkt. Nutze die Hinweise.",
    "guess.placeholder": "das geheime Wort…",
    "guess.lockIn": "Tipp abgeben",

    "results.caught": "🎉 Imposter entlarvt!",
    "results.escaped": "😈 Imposter entkommen!",
    "results.theImposterWas": "Der Imposter war",
    "results.theWordWas": "Das geheime Wort war",
    "results.guessedPrefix": "Imposter riet",
    "results.guessedRight": "richtig! +1 Bonus",
    "results.guessedWrong": "falsch.",
    "results.noGuess": "Der Imposter hat kein Wort geraten.",
    "results.votes": "Stimmen",
    "results.whoVoted": "Wer hat für wen gestimmt",
    "results.votedFor": "stimmte für",
    "results.correct": "✓ Imposter erkannt",
    "results.voteCount": "{count} Stimme",
    "results.voteCountPlural": "{count} Stimmen",
    "results.imposterTag": "👈 Imposter",
    "results.points": "Punkte diese Runde",
    "results.playAgain": "Noch eine Runde",
    "results.backToLobby": "Zurück zur Lobby",
    "results.waitingHost": "Warte, bis der Host die nächste Runde startet…",

    "players.title": "Spieler ({count})",
    "players.choosing": "✍️ wählt…",
    "players.voted": "🗳️ abgestimmt",
    "players.you": "du",
    "players.host": "Host",

    "notice.notEnough": "Ein Spieler hat den Raum verlassen — nicht genug Spieler, um fortzufahren. Zurück zur Lobby.",
    "notice.imposterLeft": "Der Imposter hat den Raum verlassen — Runde abgebrochen. Zurück zur Lobby.",
  },
};

export const LANGS = ["en", "de"];

const LangContext = createContext({ lang: "en", setLang: () => {}, t: (k) => k });

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(
    () => localStorage.getItem("lang") || (navigator.language?.startsWith("de") ? "de" : "en")
  );

  const value = useMemo(() => {
    function setLang(l) {
      localStorage.setItem("lang", l);
      setLangState(l);
    }
    function t(key, vars) {
      const dict = STRINGS[lang] || STRINGS.en;
      let s = dict[key] ?? STRINGS.en[key] ?? key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          s = s.replace(new RegExp(`\\{${k}\\}`, "g"), v);
        }
      }
      return s;
    }
    return { lang, setLang, t };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
