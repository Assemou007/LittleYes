# Un petit Oui

Carte animée pour inviter quelqu'un à un date, avec des flocons qui tombent doucement (Noël), des cœurs (Saint-Valentin) ou des étoiles (anniversaire).

- Page d'accueil : un formulaire crée la carte (occasion, prénom, petit mot, jour, heure, lieu) et un aperçu en direct.
- Le lien contient toute la carte : aucune inscription. Seul l'e-mail de l'expéditeur (facultatif) est gardé par une petite fonction sur Vercel, sous un code court, pour lui transmettre la réponse.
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
| `cle` | non | Code court qui désigne votre e-mail, pour recevoir la réponse « Oui » ou « Non » | `k7m2pq9xr4td` |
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
| `VITE_RESPONSE_WEBHOOK_URL` | Boîte de secours des réponses, pour les cartes dont le lien n'a pas de paramètre `cle`. Adresse d'un formulaire qui accepte un envoi JSON, par exemple un formulaire gratuit [Formspree](https://formspree.io) (`https://formspree.io/f/xxxxxxxx`). Sans cette variable, ces cartes sans code gardent la réponse dans le navigateur de la personne invitée. |

## Recevoir les réponses « Oui » et « Non »

L'expéditeur écrit son e-mail dans le champ « Votre e-mail pour recevoir la réponse » du formulaire de la page d'accueil. Son adresse n'apparaît pas dans le lien.

Fonctionnement :

1. À la création de la carte, le navigateur envoie l'adresse à la fonction Vercel `/api/invite`. Elle la range dans [Upstash Redis](https://upstash.com) (offre gratuite) sous un code court et au hasard, valable un an, puis renvoie ce code.
2. Le lien contient ce code (paramètre `cle`), par exemple `?pour=Camille&de=Alex&cle=k7m2pq9xr4td&theme=noel`.
3. Quand la personne répond, le navigateur appelle `/api/answer` avec le code. La fonction retrouve l'adresse, réserve le code (une carte ne reçoit qu'une seule réponse ; les suivantes sont refusées avec le statut 409), puis envoie l'e-mail par [FlowForm](https://flowform.to), un service gratuit sans compte. L'adresse n'est jamais renvoyée au navigateur.
4. Sans e-mail (donc sans code), rien n'est envoyé, sauf si `VITE_RESPONSE_WEBHOOK_URL` est défini.

Mise en place sur Vercel (une seule fois) :

1. Pousser le code sur GitHub. Vercel redéploie le site avec les fonctions du dossier `api/`.
2. Dans le tableau de bord Vercel : projet → onglet **Storage** → **Create Database** → **Upstash for Redis** (offre gratuite) → **Create**, puis **Connect** au projet.
3. Vercel ajoute seul les variables `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN` (ou `KV_REST_API_URL` et `KV_REST_API_TOKEN` selon l'offre). Redéployer si Vercel le demande.

Sans ces variables, la création d'un lien avec e-mail affiche un message d'erreur. Les cartes sans e-mail marchent quand même.

En local, `npm run dev` fait tourner les mêmes fonctions avec un stockage en mémoire : les codes sont perdus au redémarrage.

Quand l'envoi est actif, une petite phrase prévient la personne invitée que sa réponse sera transmise à l'expéditeur.
