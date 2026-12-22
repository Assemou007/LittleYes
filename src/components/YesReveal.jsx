import { motion } from "motion/react";
import { downloadCalendar } from "../lib/calendar.js";
import { fillName, getTheme } from "../lib/content.js";
import { formatWhen, hasDateDetails } from "../lib/invite.js";

const BURST = Array.from({ length: 16 }, (_, index) => {
  const angle = (index / 16) * Math.PI * 2;
  const distance = 120 + (index % 4) * 34;
  return {
    tx: Math.cos(angle) * distance,
    ty: Math.sin(angle) * distance - 20,
    delay: 0.05 + (index % 5) * 0.05,
    char: index % 3 === 0 ? "♥" : index % 3 === 1 ? "✦" : "❀",
    size: 14 + (index % 4) * 6,
  };
});

export default function YesReveal({
  invite,
  reducedMotion,
  onReplay,
  onEdit,
}) {
  const theme = getTheme(invite.theme);
  const when = formatWhen(invite.day, invite.time);
  const details = hasDateDetails(invite);

  return (
    <motion.article
      className="invite-card invite-card--yes"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {!reducedMotion && (
        <div className="heart-burst" aria-hidden="true">
          {BURST.map((heart, index) => (
            <span
              key={index}
              className="heart-burst__item"
              style={{
                "--tx": `${heart.tx}px`,
                "--ty": `${heart.ty}px`,
                "--delay": `${heart.delay}s`,
                fontSize: `${heart.size}px`,
              }}
            >
              {heart.char}
            </span>
          ))}
        </div>
      )}

      <span className="invite-card__seal invite-card__seal--yes" aria-hidden="true">
        ♥
      </span>

      <motion.p
        className="yes-kicker"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45 }}
      >
        C'est un oui <span aria-hidden="true">♥</span>
      </motion.p>

      <motion.h2
        className="yes-title"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: 0.16,
          type: "spring",
          stiffness: 260,
          damping: 15,
        }}
      >
        Oui&nbsp;!
      </motion.h2>

      <motion.p
        className="yes-line"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.5 }}
      >
        {fillName(theme.yesLine, invite.recipient)}
      </motion.p>

      {details ? (
        <motion.div
          className="date-ticket"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="date-ticket__label">{theme.ticketLabel}</p>
          {when && (
            <div className="date-ticket__row">
              <span className="date-ticket__key">Quand</span>
              <span className="date-ticket__value">{when}</span>
            </div>
          )}
          {invite.place && (
            <div className="date-ticket__row">
              <span className="date-ticket__key">Où</span>
              <span className="date-ticket__value">{invite.place}</span>
            </div>
          )}
          {invite.day && (
            <button
              type="button"
              className="btn-ticket"
              onClick={() => downloadCalendar(invite)}
            >
              Ajouter à mon calendrier
            </button>
          )}
        </motion.div>
      ) : (
        <motion.p
          className="yes-line yes-line--soft"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          À toi de choisir le moment et le lieu. Écris-moi, je m'occupe du
          reste <span aria-hidden="true">♥</span>
        </motion.p>
      )}

      {invite.sender && (
        <motion.p
          className="invite-card__sign"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          — {invite.sender}
        </motion.p>
      )}

      <motion.div
        className="yes-actions"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.5 }}
      >
        <button type="button" className="link-soft" onClick={onReplay}>
          Rejouer la demande
        </button>
        <span className="yes-actions__dot" aria-hidden="true">
          ·
        </span>
        <button type="button" className="link-soft" onClick={onEdit}>
          Créer la mienne
        </button>
      </motion.div>
    </motion.article>
  );
}
