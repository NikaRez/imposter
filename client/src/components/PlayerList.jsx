import { useLang } from "../i18n.jsx";

export default function PlayerList({ state }) {
  const { t } = useLang();
  const { players, phase, currentTurnPlayerId, you } = state;
  const sorted =
    phase === "results" || phase === "lobby"
      ? [...players].sort((a, b) => b.score - a.score)
      : players;

  return (
    <div className="card players">
      <h3>{t("players.title", { count: players.length })}</h3>
      <ul>
        {sorted.map((p) => {
          const isTurn = p.id === currentTurnPlayerId;
          let status = null;
          if (phase === "clues" && isTurn) status = t("players.choosing");
          else if (phase === "clues" && p.submittedThisRound) status = "✓";
          else if (phase === "voting") status = p.hasVoted ? t("players.voted") : "…";
          return (
            <li key={p.id} className={isTurn ? "turn" : ""}>
              <span className="pname">
                {p.name}
                {p.id === you.id && <span className="you-tag">{t("players.you")}</span>}
                {p.isHost && <span className="host-tag">{t("players.host")}</span>}
              </span>
              <span className="pmeta">
                {status && <span className="pstatus">{status}</span>}
                <span className="score">{p.score}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
