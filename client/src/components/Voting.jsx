import { emit } from "../socket.js";
import { useLang } from "../i18n.jsx";
import ClueBoard from "./ClueBoard.jsx";

export default function Voting({ state }) {
  const { t } = useLang();
  const { you, players } = state;
  const others = players.filter((p) => p.id !== you.id);

  return (
    <div className="card">
      <h2>{t("voting.title")}</h2>
      <p className="muted">{t("voting.desc")}</p>

      <ClueBoard state={state} />

      {you.hasVoted ? (
        <p className="waiting">{t("voting.locked")}</p>
      ) : (
        <div className="vote-grid">
          {others.map((p) => (
            <button
              key={p.id}
              className="btn vote"
              onClick={() => emit("submitVote", { suspectId: p.id })}
            >
              {p.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
