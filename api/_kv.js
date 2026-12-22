// Petit stockage clé-valeur pour les fonctions Vercel.
// En production : Upstash Redis (REST), branché depuis le tableau de bord Vercel
// (variables KV_REST_API_URL / KV_REST_API_TOKEN ou UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).
// En local avec « npm run dev » : mémoire du processus, activée par KV_MEMORY=1 dans vite.config.js.

const REST_URL = (
  process.env.KV_REST_API_URL ||
  process.env.UPSTASH_REDIS_REST_URL ||
  ""
)
  .trim()
  .replace(/\/$/, "");
const REST_TOKEN = (
  process.env.KV_REST_API_TOKEN ||
  process.env.UPSTASH_REDIS_REST_TOKEN ||
  ""
).trim();
const MEMORY = process.env.KV_MEMORY === "1";
const memory = new Map();

export function kvReady() {
  return MEMORY || Boolean(REST_URL && REST_TOKEN);
}

async function command(args) {
  const response = await fetch(REST_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REST_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
  });
  if (!response.ok) throw new Error(`KV ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(`KV ${data.error}`);
  return data.result;
}

export async function kvSet(key, value, ttlSeconds) {
  if (MEMORY) {
    memory.set(key, { value, until: Date.now() + ttlSeconds * 1000 });
    return;
  }
  await command(["SET", key, value, "EX", ttlSeconds]);
}

// Pose la clé seulement si elle n'existe pas (SET NX).
// Renvoie true si c'est nous qui l'avons posée, false si elle existait déjà.
export async function kvClaim(key, ttlSeconds) {
  if (MEMORY) {
    const entry = memory.get(key);
    if (entry && entry.until >= Date.now()) return false;
    memory.set(key, { value: "1", until: Date.now() + ttlSeconds * 1000 });
    return true;
  }
  const result = await command(["SET", key, "1", "NX", "EX", ttlSeconds]);
  return result === "OK";
}

export async function kvDelete(key) {
  if (MEMORY) {
    memory.delete(key);
    return;
  }
  await command(["DEL", key]);
}

export async function kvGet(key) {
  if (MEMORY) {
    const entry = memory.get(key);
    if (!entry) return null;
    if (entry.until < Date.now()) {
      memory.delete(key);
      return null;
    }
    return entry.value;
  }
  const result = await command(["GET", key]);
  return typeof result === "string" ? result : null;
}
