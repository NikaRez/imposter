import { emit } from "../socket.js";
import { useLang } from "../i18n.jsx";

export default function Results({ state }) {
  const { t } = useLang();
  const { you, players, results } = state;
  if (!results) return null;

  const imposter = players.find((p) => p.id === results.imposterId);
  const nameOf = (id) => players.find((p) => p.id === id)?.name || "?";
  const votes = results.votes || {};
  // list voters in the room's player order
  const voters = players.filter((p) => p.id in votes);

  return (
    <div className="card results">
      <h2>{results.imposterCaught ? t("results.caught") : t("results.escaped")}</h2>

      <div className="reveal-line">
        {t("results.theImposterWas")}{" "}
        <b className="imposter-name">{imposter?.name}</b>. {t("results.theWordWas")}{" "}
        <b className="secret-word inline">{results.word}</b>{" "}
        <span className="muted">({results.category})</span>.
      </div>

      <div className="guess-line">
        {results.imposterGuess ? (
          <>
            {t("results.guessedPrefix")} “{results.imposterGuess}” —{" "}
            {results.guessedCorrectly ? (
              <b className="good-text">{t("results.guessedRight")}</b>
            ) : (
              <span className="muted">{t("results.guessedWrong")}</span>
            )}
          </>
        ) : (
          <span className="muted">{t("results.noGuess")}</span>
        )}
      </div>

      <div className="tally">
        <h3>{t("results.whoVoted")}</h3>
        <ul>
          {voters.map((p) => {
            const target = votes[p.id];
            const correct = target === results.imposterId;
            return (
              <li key={p.id}>
                <span className="vote-line">
                  {p.name} <span className="muted">{t("results.votedFor")}</span>{" "}
                  <b className={correct ? "imposter-name" : ""}>{nameOf(target)}</b>
                </span>
                {correct && <span className="vote-correct">{t("results.correct")}</span>}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="tally">
        <h3>{t("results.points")}</h3>
        <ul>
          {[...players]
            .sort((a, b) => (results.deltas[b.id] || 0) - (results.deltas[a.id] || 0))
            .map((p) => (
              <li key={p.id}>
                <span>{p.name}</span>
                <span className="delta">
                  {results.deltas[p.id] > 0 ? `+${results.deltas[p.id]}` : "0"}
                  <span className="muted"> → {p.score}</span>
                </span>
              </li>
            ))}
        </ul>
      </div>

      {you.isHost ? (
        <div className="stack">
          <button className="btn primary" onClick={() => emit("playAgain")}>
            {t("results.playAgain")}
          </button>
          <button className="btn ghost" onClick={() => emit("backToLobby")}>
            {t("results.backToLobby")}
          </button>
        </div>
      ) : (
        <p className="waiting">{t("results.waitingHost")}</p>
      )}
    </div>
  );
}
