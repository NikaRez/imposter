import { useState } from "react";
import { useLang } from "../i18n.jsx";

export default function Home({ onCreate, onJoin, streamer }) {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [mode, setMode] = useState("menu"); // menu | join

  const canCreate = name.trim().length > 0;
  const canJoin = name.trim().length > 0 && code.trim().length === 4;

  return (
    <div className="card home">
      <h1>🕵️ Imposter</h1>
      <p className="tagline">{t("home.tagline")}</p>

      <label className="field">
        <span>{t("home.yourName")}</span>
        <input
          value={name}
          maxLength={16}
          placeholder={t("home.namePlaceholder")}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      {mode === "menu" ? (
        <div className="stack">
          <button
            className="btn primary"
            disabled={!canCreate}
            onClick={() => onCreate(name)}
          >
            {t("home.createRoom")}
          </button>
          <button className="btn ghost" onClick={() => setMode("join")}>
            {t("home.joinWithCode")}
          </button>
        </div>
      ) : (
        <div className="stack">
          <label className="field">
            <span>{streamer ? t("home.roomCodeHidden") : t("home.roomCode")}</span>
            <input
              value={code}
              maxLength={4}
              placeholder={streamer ? "••••" : "ABCD"}
              type={streamer ? "password" : "text"}
              className="code-input"
              autoComplete="off"
              onChange={(e) => setCode(e.target.value.toUpperCase())}
            />
          </label>
          <button
            className="btn primary"
            disabled={!canJoin}
            onClick={() => onJoin(name, code)}
          >
            {t("home.joinRoom")}
          </button>
          <button className="btn ghost" onClick={() => setMode("menu")}>
            {t("home.back")}
          </button>
        </div>
      )}

      <details className="how">
        <summary>{t("home.howTo")}</summary>
        <ul>
          <li>
            {t("home.rule1.a")} <b>{t("home.rule1.word")}</b> {t("home.rule1.b")}{" "}
            <b>{t("home.rule1.category")}</b>.
          </li>
          <li>
            {t("home.rule2.a")} <b>{t("home.rule2.oneWord")}</b> {t("home.rule2.b")}
          </li>
          <li>{t("home.rule3")}</li>
          <li>{t("home.rule4")}</li>
        </ul>
      </details>
    </div>
  );
}
