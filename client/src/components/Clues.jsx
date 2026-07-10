import { useState } from "react";
import { emit } from "../socket.js";
import { useLang } from "../i18n.jsx";
import ClueBoard from "./ClueBoard.jsx";

export default function Clues({ state }) {
  const { t } = useLang();
  const { you, category, currentTurnPlayerId, players } = state;
  const [word, setWord] = useState("");

  const myTurn = currentTurnPlayerId === you.id;
  const current = players.find((p) => p.id === currentTurnPlayerId);

  function submit(e) {
    e.preventDefault();
    const w = word.trim();
    if (!w) return;
    emit("submitClue", { word: w });
    setWord("");
  }

  return (
    <div className="card">
      <div className="hint-row">
        <span className="category-pill small">{t("clues.category", { category })}</span>
        {you.role === "innocent" ? (
          <span className="word-reminder">
            {t("clues.word")} <b>{you.word}</b>
          </span>
        ) : (
          <span className="word-reminder imposter">{t("clues.youImposter")}</span>
        )}
      </div>

      <ClueBoard state={state} />

      {myTurn ? (
        <form className="clue-form" onSubmit={submit}>
          <p className="your-turn">{t("clues.yourTurn")}</p>
          <div className="row">
            <input
              autoFocus
              value={word}
              maxLength={20}
              placeholder={t("clues.placeholder")}
              onChange={(e) => setWord(e.target.value)}
            />
            <button className="btn primary" disabled={!word.trim()}>
              {t("clues.submit")}
            </button>
          </div>
          {you.role === "imposter" && (
            <p className="micro">{t("clues.imposterHint")}</p>
          )}
        </form>
      ) : (
        <p className="waiting">{t("clues.waiting", { name: current?.name || "…" })}</p>
      )}

      {you.isHost && !myTurn && (
        <button
          className="btn tiny ghost skip"
          onClick={() => emit("skipTurn")}
        >
          {t("clues.skip", { name: current?.name || "" })}
        </button>
      )}
    </div>
  );
}
