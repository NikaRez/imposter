import { emit } from "../socket.js";
import { useLang } from "../i18n.jsx";

export default function Reveal({ state }) {
  const { t } = useLang();
  const { you, category } = state;
  const imposter = you.role === "imposter";

  return (
    <div className="card reveal">
      <p className="muted">{t("reveal.yourRole")}</p>

      <div className={"role-card " + (imposter ? "bad" : "good")}>
        {imposter ? (
          <>
            <div className="role-title">{t("reveal.imposterTitle")}</div>
            <p>{t("reveal.imposterDesc")}</p>
          </>
        ) : (
          <>
            <div className="role-title">{t("reveal.innocentTitle")}</div>
            <p>{t("reveal.yourWordIs")}</p>
            <div className="secret-word">{you.word}</div>
          </>
        )}
        <div className="category-pill">{t("reveal.category", { category })}</div>
      </div>

      {you.isHost ? (
        <button className="btn primary" onClick={() => emit("beginClues")}>
          {t("reveal.startClues")}
        </button>
      ) : (
        <p className="waiting">{t("reveal.memorize")}</p>
      )}
    </div>
  );
}
