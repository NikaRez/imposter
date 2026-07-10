import { useState } from "react";
import { emit } from "../socket.js";
import { useLang } from "../i18n.jsx";
import ClueBoard from "./ClueBoard.jsx";

export default function Guess({ state }) {
  const { t } = useLang();
  const { you, category } = state;
  const [guess, setGuess] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!guess.trim()) return;
    emit("submitGuess", { guess: guess.trim() });
  }

  if (!you.isImposter) {
    return (
      <div className="card">
        <h2>{t("guess.votesIn")}</h2>
        <p className="waiting">{t("guess.waitingImposter")}</p>
        <ClueBoard state={state} />
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{t("guess.title")}</h2>
      <p className="muted">{t("guess.desc", { category })}</p>

      <ClueBoard state={state} />

      <form className="clue-form" onSubmit={submit}>
        <div className="row">
          <input
            autoFocus
            value={guess}
            maxLength={30}
            placeholder={t("guess.placeholder")}
            onChange={(e) => setGuess(e.target.value)}
          />
          <button className="btn primary" disabled={!guess.trim()}>
            {t("guess.lockIn")}
          </button>
        </div>
      </form>
    </div>
  );
}
