// Crée un fichier calendrier (.ics) pour le date, une fois le « Oui » reçu.

import { fillName, getTheme } from "./content.js";

function escapeIcs(text) {
  return String(text || "")
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

// Les lignes d'un fichier .ics ne doivent pas dépasser 75 octets.
function foldLine(line) {
  const parts = [];
  let rest = line;
  while (rest.length > 72) {
    parts.push(rest.slice(0, 72));
    rest = ` ${rest.slice(72)}`;
  }
  parts.push(rest);
  return parts.join("\r\n");
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function stamp(date) {
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  );
}

function buildDates(day, time) {
  const [year, month, date] = day.split("-").map(Number);
  if (!year || !month || !date) return null;
  const compact = `${year}${pad(month)}${pad(date)}`;

  if (!time) {
    const next = new Date(Date.UTC(year, month - 1, date + 1));
    const nextDay = `${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`;
    return {
      start: `DTSTART;VALUE=DATE:${compact}`,
      end: `DTEND;VALUE=DATE:${nextDay}`,
    };
  }

  const [hours, minutes] = time.split(":").map(Number);
  const start = new Date(Date.UTC(year, month - 1, date, hours, minutes || 0));
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  return {
    start: `DTSTART:${compact}T${pad(hours)}${pad(minutes || 0)}00`,
    end:
      `DTEND:${end.getUTCFullYear()}${pad(end.getUTCMonth() + 1)}${pad(end.getUTCDate())}` +
      `T${pad(end.getUTCHours())}${pad(end.getUTCMinutes())}00`,
  };
}

export function buildCalendarFile(invite) {
  if (!invite || !/^\d{4}-\d{2}-\d{2}$/.test(invite.day || "")) return null;
  const time = /^\d{2}:\d{2}$/.test(invite.time || "") ? invite.time : "";
  const dates = buildDates(invite.day, time);
  if (!dates) return null;

  const theme = getTheme(invite.theme);
  const summary = fillName(theme.calendarTitle, invite.recipient);
  const description = [
    invite.message,
    invite.sender ? `— ${invite.sender}` : "Invitation envoyée avec Un petit Oui",
  ]
    .filter(Boolean)
    .join("\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Un petit Oui//Invitation//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:petit-oui-${invite.day}-${Math.random().toString(36).slice(2, 10)}@un-petit-oui`,
    `DTSTAMP:${stamp(new Date())}`,
    dates.start,
    dates.end,
    `SUMMARY:${escapeIcs(summary)}`,
    invite.place ? `LOCATION:${escapeIcs(invite.place)}` : "",
    description ? `DESCRIPTION:${escapeIcs(description)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);

  return {
    filename: `date-${invite.day}.ics`,
    content: `${lines.map(foldLine).join("\r\n")}\r\n`,
  };
}

export function downloadCalendar(invite) {
  const file = buildCalendarFile(invite);
  if (!file) return;
  const blob = new Blob([file.content], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
