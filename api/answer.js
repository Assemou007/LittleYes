// POST /api/answer  { code, pour, de, reponse, occasion, jour, heure, lieu }  ->  { ok: true }
// Retrouve l'e-mail de l'expéditeur sous le code, puis envoie la réponse par FlowForm.
// L'adresse n'est jamais renvoyée au navigateur.

import { kvGet, kvReady } from "./_kv.js";

const FLOWFORM = (process.env.FLOWFORM_URL || "https://flowform.to/").trim();
const CODE_RE = /^[23456789abcdefghjkmnpqrstuvwxyz]{12}$/;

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

  try {
    const sent = await fetch(`${FLOWFORM}${encodeURIComponent(email)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ _subject: subject, _gotcha: "", ...fields }),
    });
    if (!sent.ok) {
      return Response.json({ error: "send" }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "send" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
