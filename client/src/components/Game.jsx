import { useLang } from "../i18n.jsx";
import Lobby from "./Lobby.jsx";
import Reveal from "./Reveal.jsx";
import Clues from "./Clues.jsx";
import Voting from "./Voting.jsx";
import Guess from "./Guess.jsx";
import Results from "./Results.jsx";
import PlayerList from "./PlayerList.jsx";
import RoomCode from "./RoomCode.jsx";

export default function Game({ state, streamer, onLeave }) {
  const { t } = useLang();
  const { phase } = state;

  const screens = {
    lobby: <Lobby state={state} streamer={streamer} />,
    reveal: <Reveal state={state} />,
    clues: <Clues state={state} />,
    voting: <Voting state={state} />,
    guess: <Guess state={state} />,
    results: <Results state={state} />,
  };

  return (
    <div className="game">
      <div className="roombar">
        <div>
          {t("room.label")} <RoomCode code={state.code} streamer={streamer} />
          {state.phase !== "lobby" && (
            <span className="muted">
              {" · "}
              {t("room.round", { round: state.round, total: state.totalRounds })}
            </span>
          )}
        </div>
        <button className="btn tiny ghost" onClick={onLeave}>
          {t("room.leave")}
        </button>
      </div>

      <div className="game-grid">
        <main className="stage">{screens[phase] || <Lobby state={state} />}</main>
        <aside className="side">
          <PlayerList state={state} />
        </aside>
      </div>
    </div>
  );
}
