// Envoie la réponse (« Oui » ou « Non ») à l'expéditeur de l'invitation.
// - Le lien porte un code court (paramètre « cle »), pas l'e-mail.
//   Les fonctions Vercel (/api/invite et /api/answer) retrouvent l'adresse sous ce code
//   et envoient la réponse vers FlowForm (flowform.to), service gratuit sans compte.
// - Sans code, on utilise la boîte de secours VITE_RESPONSE_WEBHOOK_URL si elle est configurée.
// - Sans l'une ni l'autre, rien n'est envoyé : la réponse reste dans le navigateur.

import { getTheme } from "./content.js";

const FALLBACK = (import.meta.env.VITE_RESPONSE_WEBHOOK_URL || "").trim();

export function responsesEnabledFor(invite) {
  return Boolean(invite?.code || FALLBACK);
}

// Enregistre l'e-mail de l'expéditeur et renvoie le code à mettre dans le lien.
export async function registerEmail(email) {
  const response = await fetch("/api/invite", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) throw new Error(`invite ${response.status}`);
  const data = await response.json();
  if (!data?.code) throw new Error("invite code");
  return data.code;
}

function answerFields(invite, answer) {
  const theme = getTheme(invite.theme);
  return {
    pour: invite.recipient,
    de: invite.sender || "",
    reponse: answer === "yes" ? "Oui" : "Non",
    occasion: theme.label,
    jour: invite.day || "",
    heure: invite.time || "",
    lieu: invite.place || "",
  };
}

export function sendAnswer(invite, answer) {
  if (!responsesEnabledFor(invite)) return;
  const fields = answerFields(invite, answer);

  const toSender = Boolean(invite.code);
  const url = toSender ? "/api/answer" : FALLBACK;
  const body = toSender
    ? { code: invite.code, ...fields }
    : {
        _subject: `Un petit Oui : ${invite.recipient} a répondu ${fields.reponse}`,
        ...fields,
      };

  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {});
}
