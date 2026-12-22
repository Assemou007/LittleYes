import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import NoReveal from "./NoReveal.jsx";
import SharePanel from "./SharePanel.jsx";
import YesReveal from "./YesReveal.jsx";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { NO_LABELS, getTheme, isNoFinal, noLabel } from "../lib/content.js";
import { responsesEnabledFor, sendAnswer } from "../lib/respond.js";

const ENVELOPE_MS = 1900;

function hintFor(clicks) {
  if (clicks === 0) return "Vas-y, réponds honnêtement…";
  if (clicks === 1) return "Prends ton temps. Un « non » reste un « non ».";
  if (clicks < NO_LABELS.length) return "Le « Oui » t'attend, juste à côté.";
  return "Tu peux aussi refuser. Clique pour confirmer.";
}

function EnvelopeStep({ invite, theme, onOpen }) {
  return (
    <div className="envelope-scene">
      <p className="eyebrow-row justify-center">
        <span className="eyebrow-rule" aria-hidden="true" />
        <span aria-hidden="true">♥</span>
        {invite.sender
          ? `De la part de ${invite.sender}`
          : theme.envelopeKicker}
        <span aria-hidden="true">♥</span>
        <span className="eyebrow-rule eyebrow-rule--right" aria-hidden="true" />
      </p>

      <motion.button
        type="button"
        className="envelope"
        onClick={onOpen}
        aria-label={`Ouvrir l'invitation pour ${invite.recipient}`}
        initial={{ opacity: 0, y: 26, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="envelope__body" aria-hidden="true" />
        <span className="envelope__flap" aria-hidden="true" />
        <span className="envelope__letter" aria-hidden="true">
          <span className="envelope__letter-brand">Un petit Oui</span>
          <span className="envelope__letter-name">{invite.recipient}</span>
        </span>
        <span className="envelope__front" aria-hidden="true" />
        <span className="envelope__seal" aria-hidden="true">
          ♥
        </span>
      </motion.button>

      <p className="envelope-hint">Touchez l'enveloppe pour ouvrir</p>
    </div>
  );
}

function QuestionStep({ invite, theme, reducedMotion, onYes, onNo }) {
  const [noClicks, setNoClicks] = useState(0);
  const final = isNoFinal(noClicks);

  // Chaque clic change le texte du « Non ». Au dernier, on passe au refus.
  const handleNoClick = () => {
    if (final) {
      onNo();
      return;
    }
    setNoClicks((count) => count + 1);
  };

  const yesScale = 1 + Math.min(noClicks * 0.04, 0.16);
  const label = noLabel(noClicks);

  return (
    <motion.article
      className="invite-card"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.98 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="invite-card__seal" aria-hidden="true">
        ♥
      </span>
      <p className="invite-card__brand">Un petit Oui</p>
      <p className="invite-card__kicker">Pour</p>
      <h2 className="invite-card__name">{invite.recipient}</h2>
      <div className="invite-card__divider" aria-hidden="true">
        <span>♥</span>
      </div>

      <p className="invite-card__message">
        {invite.message || theme.defaultMessage}
      </p>

      <p className="invite-card__question">{theme.question}</p>

      <div className="answer-zone">
        <motion.button
          type="button"
          className="btn-yes"
          onClick={onYes}
          animate={reducedMotion ? undefined : { scale: yesScale }}
          whileHover={reducedMotion ? undefined : { scale: yesScale + 0.05 }}
          whileTap={reducedMotion ? undefined : { scale: yesScale * 0.96 }}
          transition={{ type: "spring", stiffness: 380, damping: 20 }}
        >
          Oui <span className="btn-yes__heart" aria-hidden="true">♥</span>
        </motion.button>

        <motion.button
          type="button"
          className={`btn-no${final ? " btn-no--final" : ""}`}
          whileTap={reducedMotion ? undefined : { scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          onClick={handleNoClick}
        >
          <motion.span
            key={label}
            className="btn-no__label"
            initial={reducedMotion ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.span>
        </motion.button>
      </div>

      <p className="answer-hint" aria-live="polite">
        {hintFor(noClicks)}
      </p>

      {responsesEnabledFor(invite) && (
        <p className="answer-privacy">
          Ta réponse sera transmise à{" "}
          {invite.sender || "la personne qui t'invite"}.
        </p>
      )}

      {invite.sender && (
        <p className="invite-card__sign">— {invite.sender}</p>
      )}
    </motion.article>
  );
}

export default function Experience({ invite, created, onEdit }) {
  const reducedMotion = usePrefersReducedMotion();
  const theme = getTheme(invite.theme);
  const [phase, setPhase] = useState(reducedMotion ? "question" : "envelope");
  const [round, setRound] = useState(0);
  const sentRef = useRef(false);

  useEffect(() => {
    if (phase !== "envelope") return undefined;
    const timer = window.setTimeout(() => setPhase("question"), ENVELOPE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, round]);

  const replay = () => {
    sentRef.current = false;
    setRound((value) => value + 1);
    setPhase(reducedMotion ? "question" : "envelope");
  };

  const answerYes = () => {
    if (sentRef.current) return;
    sentRef.current = true;
    sendAnswer(invite, "yes");
    setPhase("yes");
  };

  const answerNo = () => {
    if (sentRef.current) return;
    sentRef.current = true;
    sendAnswer(invite, "no");
    setPhase("no");
  };

  const announcement =
    phase === "envelope"
      ? "Une enveloppe scellée attend d'être ouverte."
      : phase === "question"
        ? `Une question attend la réponse de ${invite.recipient}.`
        : phase === "yes"
          ? `${invite.recipient} a dit oui !`
          : `${invite.recipient} a refusé l'invitation.`;

  return (
    <section
      className="experience relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 pt-3 sm:px-6 sm:pt-6"
      aria-label={`Invitation à un date pour ${invite.recipient}`}
    >
      <h1 className="sr-only">
        Invitation à un date pour {invite.recipient}
      </h1>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="invite-stage">
        <AnimatePresence mode="wait" initial={false}>
          {phase === "envelope" && (
            <motion.div
              key="envelope"
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.35 }}
            >
              <EnvelopeStep
                invite={invite}
                theme={theme}
                onOpen={() => setPhase("question")}
              />
            </motion.div>
          )}

          {phase === "question" && (
            <motion.div key="question" className="w-full" exit={{ opacity: 0 }}>
              <QuestionStep
                key={round}
                invite={invite}
                theme={theme}
                reducedMotion={reducedMotion}
                onYes={answerYes}
                onNo={answerNo}
              />
            </motion.div>
          )}

          {phase === "yes" && (
            <motion.div key="yes" className="w-full" exit={{ opacity: 0 }}>
              <YesReveal
                invite={invite}
                reducedMotion={reducedMotion}
                onReplay={replay}
                onEdit={onEdit}
              />
            </motion.div>
          )}

          {phase === "no" && (
            <motion.div key="no" className="w-full" exit={{ opacity: 0 }}>
              <NoReveal
                invite={invite}
                onReplay={replay}
                onYes={answerYes}
                onEdit={onEdit}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {created && (
          <motion.div
            key="share"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SharePanel invite={invite} onEdit={onEdit} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
