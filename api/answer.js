// POST /api/answer  { code, pour, de, reponse, occasion, jour, heure, lieu }  ->  { ok: true }
// Retrouve l'e-mail de l'expéditeur sous le code, puis envoie la réponse par FlowForm.
// - Une carte ne répond qu'une fois : la clé « used:{code} » est posée de façon atomique.
// - L'adresse de l'expéditeur n'est jamais renvoyée au navigateur.

import { kvClaim, kvDelete, kvGet, kvReady } from "./_kv.js";

const FLOWFORM = (process.env.FLOWFORM_URL || "https://flowform.to/").trim();
const CODE_RE = /^[23456789abcdefghjkmnpqrstuvwxyz]{12}$/;
const TTL_SECONDS = 365 * 24 * 60 * 60;

function clean(value, max = 60) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, max);
}

export async function POST(request) {
  if (!kvReady()) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  let body = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const code = typeof body?.code === "string" ? body.code : "";
  if (!CODE_RE.test(code)) {
    return Response.json({ error: "code" }, { status: 400 });
  }

  let email = "";
  try {
    email = (await kvGet(`invite:${code}`)) || "";
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  if (!email) return Response.json({ error: "not_found" }, { status: 404 });

  const pour = clean(body?.pour, 45);
  const label =
    body?.reponse === "Oui" ? "Oui" : body?.reponse === "Non" ? "Non" : "";
  if (!pour || !label) {
    return Response.json({ error: "fields" }, { status: 400 });
  }

  // Une seule réponse par carte : on réserve le code avant l'envoi.
  const usedKey = `used:${code}`;
  let claimed = false;
  try {
    claimed = await kvClaim(usedKey, TTL_SECONDS);
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  if (!claimed) {
    return Response.json({ error: "already" }, { status: 409 });
  }

  const subject = `Un petit Oui : ${pour} a répondu ${label}`;
  const fields = {
    pour,
    de: clean(body?.de, 45),
    reponse: label,
    occasion: clean(body?.occasion, 40),
    jour: clean(body?.jour, 10),
    heure: clean(body?.heure, 5),
    lieu: clean(body?.lieu, 80),
  };

  let sent = false;
  try {
    const response = await fetch(`${FLOWFORM}${encodeURIComponent(email)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ _subject: subject, _gotcha: "", ...fields }),
    });
    sent = response.ok;
  } catch {
    sent = false;
  }

  if (!sent) {
    // L'envoi a échoué : on libère le code pour qu'un nouvel essai soit possible.
    try {
      await kvDelete(usedKey);
    } catch {
      // Rien de plus à faire.
    }
    return Response.json({ error: "send" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
