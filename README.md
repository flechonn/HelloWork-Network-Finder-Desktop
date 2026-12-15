# HelloWork Network Finder — Desktop

Extension Firefox pour ordinateur, avec manifeste Manifest V2.

Les pages détaillées d'offres prises en charge sont HelloWork, Welcome to the Jungle et France Travail. L'extension extrait le nom de l'entreprise, le compare aux entreprises du fichier local `Connections.csv` et affiche les contacts correspondants comme sur HelloWork.

Depuis la racine du dépôt, exécuter `npm run build:extensions`. Le dossier sera alors prêt à être chargé dans Firefox via `about:debugging#/runtime/this-firefox`.

La commande copie dans ce dossier le noyau commun, le script de contenu, les styles, l'icône et `Connections.csv`. Ce fichier contient des données personnelles et n'est pas inclus dans ce dépôt. Après clonage, place ton export LinkedIn localement dans ce dossier sous le nom `Connections.csv` pour utiliser l'extension. Il est ignoré par Git.
