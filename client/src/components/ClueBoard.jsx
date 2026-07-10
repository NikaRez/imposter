import { useLang } from "../i18n.jsx";

// Shows all clues given so far, grouped by round.
export default function ClueBoard({ state }) {
  const { t } = useLang();
  const { rounds } = state;
  const anyClues = rounds.some((r) => r.length > 0);
  if (!anyClues) return null;

  return (
    <div className="clueboard">
      {rounds.map((clues, i) =>
        clues.length ? (
          <div key={i} className="clue-round">
            <div className="clue-round-label">{t("clues.round", { n: i + 1 })}</div>
            <div className="clue-chips">
              {clues.map((c, j) => (
                <div key={j} className="clue-chip">
                  <span className="clue-word">{c.word}</span>
                  <span className="clue-author">{c.playerName}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null
      )}
    </div>
  );
}
