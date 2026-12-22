import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import InvitationPreview from "./InvitationPreview.jsx";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import {
  MESSAGE_MAX,
  THEME_LIST,
  getTheme,
} from "../lib/content.js";
import { cleanEmail, cleanField, cleanMessage } from "../lib/invite.js";
import { registerEmail } from "../lib/respond.js";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home({
  onCreate,
  autoFocus = false,
  theme: themeKey = "noel",
  onThemeChange,
}) {
  const theme = getTheme(themeKey);
  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [message, setMessage] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const inputRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const previewInvite = {
    recipient: cleanField(recipient, 45),
    sender: cleanField(sender, 45),
    message: cleanMessage(message),
    day,
    time,
    place: cleanField(place, 80),
    theme: themeKey,
  };

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (busy) return;
    const cleanRecipient = cleanField(recipient, 45);
    if (!cleanRecipient) {
      inputRef.current?.focus();
      return;
    }
    const cleanAddress = cleanEmail(email);
    let code = "";
    if (cleanAddress) {
      setBusy(true);
      setEmailError("");
      try {
        code = await registerEmail(cleanAddress);
      } catch {
        setBusy(false);
        setEmailError(
          "Impossible d'enregistrer votre e-mail pour le moment. Réessayez dans un instant.",
        );
        return;
      }
      setBusy(false);
    }
    onCreate({ ...previewInvite, recipient: cleanRecipient, code });
  };

  return (
    <section className="home-layout relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-4 sm:px-8 sm:pt-8">
      <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-12">
        <motion.div
          variants={container}
          initial={reducedMotion ? false : "hidden"}
          animate="show"
          className="w-full"
        >
          <motion.p variants={item} className="eyebrow-row">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span aria-hidden="true">♥</span>
            Une invitation qui vient du cœur
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 font-display text-[clamp(3rem,7.4vw,5.6rem)] font-medium leading-[0.9] tracking-[-0.03em] text-cream-50"
          >
            Dis-le avec
            <br />
            <em className="italic text-gold-300">un petit Oui</em>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-[0.95rem] leading-7 text-cream-100/70"
          >
            Crée une carte animée pour inviter quelqu'un à {theme.intro}. Un
            prénom, quelques mots, un lien à envoyer. À elle ou à lui de
            répondre…
          </motion.p>

          <motion.form
            variants={item}
            onSubmit={handleSubmit}
            className="invite-form mt-8"
          >
            <div className="field">
              <span className="field-label" id="theme-label">
                L'occasion
              </span>
              <div
                className="theme-picker"
                role="radiogroup"
                aria-labelledby="theme-label"
              >
                {THEME_LIST.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={themeKey === item.id}
                    className={`theme-pill${themeKey === item.id ? " is-active" : ""}`}
                    onClick={() => onThemeChange?.(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="recipient">
                Pour qui ? <span className="field-required">obligatoire</span>
              </label>
              <input
                ref={inputRef}
                id="recipient"
                name="recipient"
                className="field-input"
                maxLength={45}
                autoComplete="off"
                placeholder="Son prénom — ex. Camille"
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="field-label" htmlFor="sender">
                  De la part de <span className="field-optional">facultatif</span>
                </label>
                <input
                  id="sender"
                  name="sender"
                  className="field-input"
                  maxLength={45}
                  autoComplete="off"
                  placeholder="Votre prénom — ex. Alex"
                  value={sender}
                  onChange={(event) => setSender(event.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="place">
                  Lieu du date <span className="field-optional">facultatif</span>
                </label>
                <input
                  id="place"
                  name="place"
                  className="field-input"
                  maxLength={80}
                  autoComplete="off"
                  placeholder={theme.placeholderPlace}
                  value={place}
                  onChange={(event) => setPlace(event.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="email">
                Votre e-mail pour recevoir la réponse{" "}
                <span className="field-optional">facultatif</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="field-input"
                maxLength={80}
                autoComplete="email"
                placeholder="vous@exemple.fr"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (emailError) setEmailError("");
                }}
              />
              <p className="field-note">
                La réponse « Oui » ou « Non » arrivera dans cette boîte. Votre
                adresse n'apparaît pas dans le lien.
              </p>
              {emailError && (
                <p className="field-note field-note--error" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            <div className="field">
              <div className="flex items-baseline justify-between gap-3">
                <label className="field-label" htmlFor="message">
                  Votre message <span className="field-optional">facultatif</span>
                </label>
                <span className="field-count" aria-hidden="true">
                  {message.length}/{MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                rows={3}
                className="field-input field-textarea"
                maxLength={MESSAGE_MAX}
                placeholder={theme.placeholderMessage}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label className="field-label" htmlFor="day">
                  Jour du date <span className="field-optional">facultatif</span>
                </label>
                <input
                  id="day"
                  name="day"
                  type="date"
                  className="field-input field-date"
                  value={day}
                  onChange={(event) => setDay(event.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="time">
                  Heure <span className="field-optional">facultatif</span>
                </label>
                <input
                  id="time"
                  name="time"
                  type="time"
                  className="field-input field-date"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                />
              </div>
            </div>

            <p className="field-note">
              Les détails du date restent secrets : ils ne s'affichent que si la
              personne répond « Oui ».
            </p>

            <button
              className="btn-primary w-full sm:w-auto"
              type="submit"
              disabled={busy}
            >
              {busy ? "Création du lien…" : "Créer mon invitation"}{" "}
              {!busy && <span aria-hidden="true">→</span>}
            </button>
            <p className="mt-4 text-[0.72rem] leading-5 text-cream-100/55">
              Aucune inscription. La carte tient dans le lien. Seul votre
              e-mail, si vous le donnez, est gardé sur le serveur pour vous
              transmettre la réponse.
            </p>
          </motion.form>
        </motion.div>

        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, scale: 0.95, y: 26 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full lg:sticky lg:top-24"
        >
          <InvitationPreview invite={previewInvite} />
        </motion.div>
      </div>
    </section>
  );
}
