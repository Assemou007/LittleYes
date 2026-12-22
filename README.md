# Un petit Oui

Carte animée de Noël pour inviter quelqu'un à un date, avec des flocons qui tombent doucement.

- Page d'accueil : un formulaire crée la carte (prénom, petit mot, jour, heure, lieu) et un aperçu en direct.
- Le lien contient tout : pas de serveur, pas de base de données, aucune inscription.
- Carte reçue : enveloppe, question, puis réponse.
  - « Oui » : révélation animée et ticket du date (jour, heure, lieu).
  - « Non » : le texte change à chaque clic (« Tu es sûr·e ? », « Réfléchis bien… »), puis « Refuser l'invitation » mène à un écran de refus.
- Les détails du date ne s'affichent qu'après un « Oui ».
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

Le plus simple est le formulaire de la page d'accueil : il génère le lien et l'aperçu. Le bouton de partage permet de l'envoyer par WhatsApp.

Un lien a cette forme :

```
https://exemple.fr/?pour=Camille&de=Alex&mot=Un%20petit%20mot&jour=2026-12-24&heure=19:30&lieu=Au%20caf%C3%A9
```

| Paramètre | Obligatoire | Rôle | Exemple |
| --- | --- | --- | --- |
| `pour` | oui | Prénom de la personne invitée | `Camille` |
| `de` | non | Votre prénom | `Alex` |
| `mot` | non | Petit message (320 caractères au plus) | `Un petit mot` |
| `jour` | non | Jour du date, format `AAAA-MM-JJ` | `2026-12-24` |
| `heure` | non | Heure du date, format `HH:MM` | `19:30` |
| `lieu` | non | Lieu du date | `Au café` |

Les caractères spéciaux (espaces, accents, `&`, `?`) doivent être encodés, par exemple `%20` pour un espace. Le formulaire le fait tout seul.
