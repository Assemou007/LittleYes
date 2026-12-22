// Textes de la carte, partagés entre l'aperçu, la carte et les partages.

export const BRAND = "Un petit Oui";
export const BRAND_TAGLINE = "Une invitation qui vient du cœur";

export const QUESTION =
  "Tu voudrais bien qu'on se retrouve pour un date de Noël ?";

export const DEFAULT_MESSAGE =
  "Cette année, mon plus beau cadeau, ce serait un moment avec toi. Devine quoi…";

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

export const DATE_PLACEHOLDER = "Le petit café près du marché de Noël";
export const MESSAGE_PLACEHOLDER =
  "Un petit cadeau avant l'heure : une question pour toi…";
