import { getTheme } from "../lib/content.js";
import { formatWhen } from "../lib/invite.js";

export default function InvitationPreview({ invite }) {
  const theme = getTheme(invite.theme);
  const name = invite.recipient || "Camille";
  const message = invite.message || theme.defaultMessage;
  const when = formatWhen(invite.day, invite.time);

  return (
    <div className="preview-wrap">
      <div className="preview-glow" aria-hidden="true" />
      <span className="preview-heart preview-heart--a" aria-hidden="true">
        ♥
      </span>
      <span className="preview-heart preview-heart--b" aria-hidden="true">
        ✦
      </span>
      <span className="preview-heart preview-heart--c" aria-hidden="true">
        ❀
      </span>

      <div
        className="preview-card"
        role="img"
        aria-label={`Aperçu de l'invitation pour ${name}`}
      >
        <span className="preview-card__seal" aria-hidden="true">
          ♥
        </span>
        <p className="preview-card__brand">Un petit Oui</p>
        <p className="preview-card__kicker">Pour</p>
        <p className="preview-card__name">{name}</p>
        <div className="preview-card__divider" aria-hidden="true">
          <span>♥</span>
        </div>
        <p className="preview-card__message">{message}</p>
        <p className="preview-card__question">{theme.question}</p>
        <div className="preview-card__answers" aria-hidden="true">
          <span className="preview-card__yes">
            Oui <span>♥</span>
          </span>
          <span className="preview-card__no">Non</span>
        </div>
        {invite.sender && (
          <p className="preview-card__sign">— {invite.sender}</p>
        )}
        {(when || invite.place) && (
          <div className="preview-card__details">
            {when && (
              <p>
                <span>Quand</span> {when}
              </p>
            )}
            {invite.place && (
              <p>
                <span>Où</span> {invite.place}
              </p>
            )}
          </div>
        )}
      </div>

      <p className="preview-caption">
        Aperçu de votre invitation · les détails du date restent cachés
      </p>
    </div>
  );
}
