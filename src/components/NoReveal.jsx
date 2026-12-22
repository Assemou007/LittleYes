import { motion } from "motion/react";

export default function NoReveal({ invite, onReplay, onYes, onEdit }) {
  return (
    <motion.article
      className="invite-card invite-card--no"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="invite-card__seal invite-card__seal--no" aria-hidden="true">
        ♡
      </span>

      <motion.p
        className="no-kicker"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45 }}
      >
        C'est un non
      </motion.p>

      <motion.h2
        className="no-title"
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: 0.16,
          type: "spring",
          stiffness: 220,
          damping: 18,
        }}
      >
        D'accord…
      </motion.h2>

      <motion.p
        className="no-line"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.5 }}
      >
        Merci de l'avoir dit simplement, {invite.recipient}.
      </motion.p>

      <motion.div
        className="no-note"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="no-note__label">Petit mot</p>
        <p className="no-note__text">
          Pas de rancune, promis. L'invitation reste dans un coin de ma poche,
          au cas où tu changes d'avis.
        </p>
      </motion.div>

      {invite.sender && (
        <motion.p
          className="invite-card__sign"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
          — {invite.sender}
        </motion.p>
      )}

      <motion.div
        className="no-actions"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <button type="button" className="link-soft" onClick={onYes}>
          Finalement, je dis oui ♥
        </button>
        <span className="no-actions__dot" aria-hidden="true">
          ·
        </span>
        <button type="button" className="link-soft" onClick={onReplay}>
          Rejouer la demande
        </button>
        <span className="no-actions__dot" aria-hidden="true">
          ·
        </span>
        <button type="button" className="link-soft" onClick={onEdit}>
          Créer la mienne
        </button>
      </motion.div>
    </motion.article>
  );
}
