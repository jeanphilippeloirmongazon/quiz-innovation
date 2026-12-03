# Quiz des équipes

Quiz de fin de session du cours de management de l'innovation.

- `index.html` : l'écran de l'animateur, à projeter. Il affiche un QR code par manche.
- `joueur.html` : la page que les participants ouvrent en scannant le QR code (iPhone ou Android, sans appli ni compte).
- `lib/` : PeerJS 1.5.4 (connexion directe écran ↔ téléphones) et qrcode-generator 1.4.4.

## Mise en ligne avec GitHub Pages

1. Déposer ces fichiers à la racine d'un dépôt public.
2. Settings › Pages › Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Ouvrir `https://<votre-compte>.github.io/<dépôt>/` sur l'ordinateur relié au vidéoprojecteur.

Les téléphones se connectent à l'écran via le service gratuit PeerJS. Si le réseau de la salle bloque ces connexions, le jeu reste jouable : l'animateur clique la réponse de chaque équipe.
