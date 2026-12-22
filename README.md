# Un petit Oui

Carte animée pour inviter quelqu'un à un date, avec des flocons qui tombent doucement (Noël), des cœurs (Saint-Valentin) ou des étoiles (anniversaire).

- Page d'accueil : un formulaire crée la carte (occasion, prénom, petit mot, jour, heure, lieu) et un aperçu en direct.
- Le lien contient tout : pas de serveur, pas de base de données, aucune inscription.
- Carte reçue : enveloppe, question, puis réponse.
  - « Oui » : révélation animée, ticket du date (jour, heure, lieu) et bouton « Ajouter à mon calendrier ».
  - « Non » : le texte change à chaque clic (« Tu es sûr·e ? », « Réfléchis bien… »), puis « Refuser l'invitation » mène à un écran de refus.
- Les détails du date ne s'affichent qu'après un « Oui ».
- Partage : WhatsApp, copie du lien et QR code à scanner.
- Pensé d'abord pour le mobile. Quatre musiques libres, sans compte.

## Installer et lancer

Il faut Node.js (version 20 ou plus récente).

```bash
npm install
npm run dev
```

Le site s'ouvre sur l'adresse affichée par Vite, en général http://localhost:5173/.

Pour une version de production :

```bash
npm run build
npm run preview
```

Le dossier `dist/` contient alors le site statique.

## Construire un lien de carte

Le plus simple est le formulaire de la page d'accueil : il génère le lien et l'aperçu. Le panneau de partage permet de l'envoyer par WhatsApp, de le copier ou d'afficher un QR code.

Un lien a cette forme :

```
https://exemple.fr/?pour=Camille&de=Alex&mot=Un%20petit%20mot&jour=2026-12-24&heure=19:30&lieu=Au%20caf%C3%A9&theme=noel
```

| Paramètre | Obligatoire | Rôle | Exemple |
| --- | --- | --- | --- |
| `pour` | oui | Prénom de la personne invitée | `Camille` |
| `de` | non | Votre prénom | `Alex` |
| `mot` | non | Petit message (320 caractères au plus) | `Un petit mot` |
| `jour` | non | Jour du date, format `AAAA-MM-JJ` | `2026-12-24` |
| `heure` | non | Heure du date, format `HH:MM` | `19:30` |
| `lieu` | non | Lieu du date | `Au café` |
| `theme` | non | Occasion : `noel` (défaut), `valentin` ou `anniversaire` | `valentin` |

Les caractères spéciaux (espaces, accents, `&`, `?`) doivent être encodés, par exemple `%20` pour un espace. Le formulaire le fait tout seul.

## Options (facultatives)

Copiez `.env.example` en `.env.local` et remplissez ce qui vous sert.

| Variable | Rôle |
| --- | --- |
| `VITE_SITE_URL` | Adresse publique du site, avec un slash final. Sert aux balises `og:image` et `og:url`, donc à l'aperçu du lien dans WhatsApp. Par défaut : `https://assemou007.github.io/LittleYes/`. |
| `VITE_RESPONSE_WEBHOOK_URL` | Boîte de réception des réponses. Adresse d'un formulaire qui accepte un envoi JSON, par exemple un formulaire gratuit [Formspree](https://formspree.io) (`https://formspree.io/f/xxxxxxxx`). Chaque « Oui » ou « Non » est envoyé avec un e-mail de notification. Sans cette variable, les réponses restent dans le navigateur de la personne invitée. |

Quand la boîte de réception est active, une petite phrase prévient la personne invitée que sa réponse sera transmise à l'expéditeur.
