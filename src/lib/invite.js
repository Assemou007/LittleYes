// Tout le contenu de l'invitation tient dans le lien.
// Seul l'e-mail de l'expéditeur (facultatif) est gardé par les fonctions Vercel, sous un code court.

import { themeId } from "./content.js";

const CODE_RE = /^[23456789abcdefghjkmnpqrstuvwxyz]{12}$/;

export function cleanField(value, max = 60) {
  return (value || "").trim().replace(/\s+/g, " ").slice(0, max);
}

export function cleanEmail(value) {
  const email = cleanField(value, 80).toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : "";
}

export function cleanCode(value) {
  const code = (value || "").trim().toLowerCase();
  return CODE_RE.test(code) ? code : "";
}

export function cleanMessage(value) {
  return (value || "")
    .replace(/\r/g, "")
    .trim()
    .replace(/[ \t]+/g, " ")
    .slice(0, 320);
}

export function makeInviteLink(invite) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  const params = url.searchParams;
  params.set("pour", invite.recipient);
  if (invite.sender) params.set("de", invite.sender);
  if (invite.code) params.set("cle", invite.code);
  if (invite.message) params.set("mot", invite.message);
  if (invite.day) params.set("jour", invite.day);
  if (invite.time) params.set("heure", invite.time);
  if (invite.place) params.set("lieu", invite.place);
  params.set("theme", themeId(invite.theme));
  return url.toString();
}

export function readInviteFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const recipient = cleanField(params.get("pour"), 45);
  if (!recipient) return null;

  const rawDay = params.get("jour") || "";
  const rawTime = params.get("heure") || "";
  const day = /^\d{4}-\d{2}-\d{2}$/.test(rawDay) ? rawDay : "";
  const time = /^\d{2}:\d{2}$/.test(rawTime) ? rawTime : "";

  return {
    recipient,
    sender: cleanField(params.get("de"), 45),
    code: cleanCode(params.get("cle")),
    message: cleanMessage(params.get("mot")),
    day,
    time,
    place: cleanField(params.get("lieu"), 80),
    theme: themeId(params.get("theme")),
  };
}

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

export function formatDay(iso) {
  if (!iso) return "";
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  const text = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
  return capitalize(text);
}

export function formatTime(value) {
  if (!value) return "";
  const [hours, minutes] = value.split(":");
  const h = Number(hours);
  if (Number.isNaN(h)) return "";
  return minutes && minutes !== "00" ? `${h} h ${minutes}` : `${h} h`;
}

export function formatWhen(day, time) {
  const d = formatDay(day);
  const t = formatTime(time);
  if (d && t) return `${d} à ${t}`;
  if (d) return d;
  if (t) return `À ${t}`;
  return "";
}

export function hasDateDetails(invite) {
  return Boolean(invite.day || invite.time || invite.place);
}

function shareText(invite) {
  return `J'ai une petite question pour toi, ${invite.recipient} 💌`;
}

export function makeWhatsAppLink(invite) {
  const message = `${shareText(invite)} ${makeInviteLink(invite)}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function makeSmsLink(invite) {
  const message = `${shareText(invite)} ${makeInviteLink(invite)}`;
  return `sms:?&body=${encodeURIComponent(message)}`;
}
