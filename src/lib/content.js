// Textes de la carte, partagés entre l'aperçu, la carte et les partages.

export const BRAND = "Un petit Oui";
export const BRAND_TAGLINE = "Une invitation qui vient du cœur";

export const MESSAGE_MAX = 320;

// Petits textes du bouton « Non » : ils changent à chaque clic.
export const NO_LABELS = [
  "Non",
  "Tu es sûr·e ?",
  "Réfléchis bien…",
  "Vraiment ?",
  "T'es sûr·e, sûr·e ?",
  "Dernière chance…",
];

// Texte final du bouton « Non » : ce clic mène à l'écran de refus.
export const NO_FINAL_LABEL = "Refuser l'invitation";

export function isNoFinal(clicks) {
  return clicks >= NO_LABELS.length;
}

export function noLabel(clicks) {
  if (isNoFinal(clicks)) return NO_FINAL_LABEL;
  return NO_LABELS[clicks];
}

export const DEFAULT_THEME = "noel";

// Trois occasions : le décor, la question et quelques mots changent.
export const THEMES = {
  noel: {
    label: "Noël",
    decor: "snow",
    intro: "un date de Noël",
    question: "Tu voudrais bien qu'on se retrouve pour un date de Noël ?",
    defaultMessage:
      "Cette année, mon plus beau cadeau, ce serait un moment avec toi. Devine quoi…",
    placeholderMessage:
      "Un petit cadeau avant l'heure : une question pour toi…",
    placeholderPlace: "Le petit café près du marché de Noël",
    envelopeKicker: "Une lettre au pied du sapin",
    ticketLabel: "Notre date de Noël",
    calendarTitle: "Date de Noël avec {name}",
    yesLine: "Tu viens de m'offrir le plus beau cadeau avant l'heure, {name}.",
    noNote:
      "Pas de rancune, promis. L'invitation reste sous le sapin, au cas où tu changes d'avis.",
  },
  valentin: {
    label: "Saint-Valentin",
    decor: "hearts",
    intro: "un date pour la Saint-Valentin",
    question:
      "Tu voudrais bien qu'on se retrouve pour un date à la Saint-Valentin ?",
    defaultMessage:
      "Il y a quelqu'un qui me fait sourire un peu plus que les autres. Devine qui…",
    placeholderMessage: "J'ai un petit quelque chose à te demander…",
    placeholderPlace: "Le petit café près de la gare",
    envelopeKicker: "Un mot doux t'attend",
    ticketLabel: "Notre date de Saint-Valentin",
    calendarTitle: "Date de Saint-Valentin avec {name}",
    yesLine: "Tu viens de faire ma journée, {name}.",
    noNote:
      "Pas de rancune, promis. L'invitation reste dans un coin de ma poche, au cas où tu changes d'avis.",
  },
  anniversaire: {
    label: "Anniversaire",
    decor: "stars",
    intro: "un date pour un anniversaire",
    question:
      "Tu voudrais bien qu'on se retrouve pour un date, pour mon anniversaire ?",
    defaultMessage: "J'ai une petite surprise à te proposer. Devine laquelle…",
    placeholderMessage: "Un petit quelque chose à fêter avec toi…",
    placeholderPlace: "Le petit café près de la gare",
    envelopeKicker: "Une surprise t'attend",
    ticketLabel: "Notre date d'anniversaire",
    calendarTitle: "Date d'anniversaire avec {name}",
    yesLine: "Tu viens de faire de mon anniversaire un vrai cadeau, {name}.",
    noNote:
      "Pas de rancune, promis. L'invitation reste dans un coin de ma poche, au cas où tu changes d'avis.",
  },
};

export const THEME_LIST = Object.entries(THEMES).map(([id, theme]) => ({
  id,
  ...theme,
}));

export function themeId(value) {
  return value && Object.prototype.hasOwnProperty.call(THEMES, value)
    ? value
    : DEFAULT_THEME;
}

export function getTheme(value) {
  return THEMES[themeId(value)];
}

export function fillName(text, name) {
  return text.replaceAll("{name}", name);
}
