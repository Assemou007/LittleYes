// POST /api/invite  { email }  ->  { code }
// Garde l'e-mail de l'expéditeur sous un code court et au hasard.
// Le lien de la carte ne contient que ce code (paramètre « cle »).

import { randomInt } from "node:crypto";
import { kvReady, kvSet } from "./_kv.js";

const ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
const CODE_LENGTH = 12;
const TTL_SECONDS = 365 * 24 * 60 * 60;

function makeCode() {
  let code = "";
  for (let i = 0; i < CODE_LENGTH; i += 1) {
    code += ALPHABET[randomInt(ALPHABET.length)];
  }
  return code;
}

function cleanEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  return email.length <= 80 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    ? email
    : "";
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

  const email = cleanEmail(body?.email);
  if (!email) return Response.json({ error: "email" }, { status: 400 });

  const code = makeCode();
  try {
    await kvSet(`invite:${code}`, email, TTL_SECONDS);
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  return Response.json({ code });
}
