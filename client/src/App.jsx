import { useEffect, useState } from "react";
import { socket, emit } from "./socket.js";
import { useLang, LANGS } from "./i18n.jsx";
import Home from "./components/Home.jsx";
import Game from "./components/Game.jsx";
import Toast from "./components/Toast.jsx";
import Background from "./components/Background.jsx";

export default function App() {
  const { lang, setLang, t } = useLang();
  const [connected, setConnected] = useState(socket.connected);
  const [state, setState] = useState(null); // server room state, or null when on home
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null); // a translation key
  const [streamer, setStreamer] = useState(
    () => localStorage.getItem("streamerMode") === "1"
  );

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onState = (s) => setState(s);
    const onError = (msg) => setError(msg);
    const onNotice = (key) => setNotice(key);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("state", onState);
    socket.on("errorMsg", onError);
    socket.on("notice", onNotice);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("state", onState);
      socket.off("errorMsg", onError);
      socket.off("notice", onNotice);
    };
  }, []);

  function toggleStreamer() {
    setStreamer((v) => {
      const next = !v;
      localStorage.setItem("streamerMode", next ? "1" : "0");
      return next;
    });
  }

  async function createRoom(name) {
    const res = await emit("createRoom", { name });
    if (res.error) setError(res.error);
  }

  async function joinRoom(name, code) {
    const res = await emit("joinRoom", { name, code });
    if (res.error) setError(res.error);
  }

  function leave() {
    socket.disconnect();
    setState(null);
    setTimeout(() => socket.connect(), 100);
  }

  return (
    <>
      <Background />
      <div className="app">
      <header className="topbar">
        <span className="logo">🕵️ Imposter</span>
        <div className="topbar-right">
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            title={t("ui.language")}
            aria-label={t("ui.language")}
          >
            {LANGS.map((l) => (
              <option key={l} value={l}>
                {l.toUpperCase()}
              </option>
            ))}
          </select>
          <button
            className={"streamer-toggle" + (streamer ? " on" : "")}
            onClick={toggleStreamer}
            role="switch"
            aria-checked={streamer}
            title="Streamer mode hides the room code on screen"
          >
            <span className="st-icon">{streamer ? "🙈" : "👁️"}</span>
            <span className="st-label">
              {t("streamer.label")}{" "}
              <b>{streamer ? t("streamer.on") : t("streamer.off")}</b>
            </span>
            <span className="st-switch">
              <span className="st-knob" />
            </span>
          </button>
          <span className={"conn " + (connected ? "on" : "off")}>
            {connected ? t("conn.online") : t("conn.offline")}
          </span>
        </div>
      </header>

      {state ? (
        <Game state={state} streamer={streamer} onLeave={leave} />
      ) : (
        <Home onCreate={createRoom} onJoin={joinRoom} streamer={streamer} />
      )}

      <Toast message={error} variant="error" onClear={() => setError(null)} />
      <Toast
        message={notice ? t(notice) : null}
        variant="info"
        onClear={() => setNotice(null)}
      />
      </div>
    </>
  );
}
