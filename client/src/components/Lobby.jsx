import { emit } from "../socket.js";
import { useLang } from "../i18n.jsx";
import RoomCode from "./RoomCode.jsx";

export default function Lobby({ state, streamer }) {
  const { t } = useLang();
  const { you, players, minPlayers, code, totalRounds, language } = state;
  const enough = players.length >= minPlayers;

  return (
    <div className="card">
      <h2>{t("lobby.title")}</h2>
      <p className="muted">{t("lobby.desc")}</p>

      <div className="invite">
        <RoomCode code={code} streamer={streamer} big />
        <span className="copy-hint">
          {streamer ? t("lobby.copyHintStreamer") : t("lobby.copyHint")}
        </span>
      </div>

      {you.isHost ? (
        <>
          <label className="field inline">
            <span>{t("lobby.rounds")}</span>
            <select
              value={totalRounds}
              onChange={(e) => emit("setRounds", { rounds: e.target.value })}
            >
              {[1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="field inline">
            <span>{t("lobby.wordLanguage")}</span>
            <select
              value={language}
              onChange={(e) => emit("setLanguage", { language: e.target.value })}
            >
              <option value="en">English</option>
              <option value="de">Deutsch</option>
            </select>
          </label>
          <button
            className="btn primary"
            disabled={!enough}
            onClick={() => emit("startGame")}
          >
            {enough
              ? t("lobby.start")
              : t("lobby.waitingPlayers", { count: players.length, min: minPlayers })}
          </button>
        </>
      ) : (
        <p className="waiting">{t("lobby.waitingHost")}</p>
      )}
    </div>
  );
}
