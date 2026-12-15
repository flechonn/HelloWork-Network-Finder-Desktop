# HelloWork Network Finder — Desktop

Extension Firefox pour ordinateur, avec manifeste Manifest V2.

Les pages détaillées d'offres prises en charge sont HelloWork, Welcome to the Jungle et France Travail. L'extension extrait le nom de l'entreprise, le compare aux entreprises du fichier local `Connections.csv` et affiche les contacts correspondants comme sur HelloWork.

Pour lancer les tests de ce dépôt, exécuter `npm test` (Node.js requis, aucune dépendance externe).

La commande `npm run build:extensions` appartient à l'arborescence de développement complète, à sa racine où se trouve `scripts/build-extensions.js` ; elle n'est pas disponible dans ce dépôt Desktop autonome. Elle copie dans ce dossier le noyau commun, le script de contenu, les styles, l'icône et `Connections.csv`, pour préparer le chargement dans Firefox via `about:debugging#/runtime/this-firefox`.

`Connections.csv` contient des données personnelles et n'est pas inclus dans ce dépôt. Après clonage, place ton export LinkedIn localement dans ce dossier sous le nom `Connections.csv` pour utiliser l'extension. Il est ignoré par Git. Les tests utilisent des données fictives et ne nécessitent pas ce fichier.
