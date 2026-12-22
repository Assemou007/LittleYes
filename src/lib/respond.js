// Envoie la réponse (oui ou non) à l'expéditeur si une adresse de formulaire est configurée.
// Sans cette adresse, la réponse reste dans le navigateur de la personne invitée.

import { getTheme } from "./content.js";

const WEBHOOK = (import.meta.env.VITE_RESPONSE_WEBHOOK_URL || "").trim();

export const responsesEnabled = Boolean(WEBHOOK);

export function sendAnswer(invite, answer) {
  if (!WEBHOOK) return;
  const theme = getTheme(invite.theme);
  const label = answer === "yes" ? "Oui" : "Non";
  const payload = {
    _subject: `Un petit Oui : ${invite.recipient} a répondu ${label}`,
    pour: invite.recipient,
    de: invite.sender || "",
    reponse: label,
    occasion: theme.label,
    jour: invite.day || "",
    heure: invite.time || "",
    lieu: invite.place || "",
  };

  fetch(WEBHOOK, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
}
