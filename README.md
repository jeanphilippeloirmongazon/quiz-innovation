# Quiz des équipes

Quiz de fin de session du cours de management de l'innovation.

- `index.html` : l'écran de l'animateur, à projeter. Avant chaque manche, il affiche un QR code par équipe.
- `joueur.html` : la page que les participants ouvrent en scannant le QR code de leur équipe (iPhone ou Android, sans appli ni compte).
- `lib/` : MQTT.js 5.10.1 (relais par internet entre l'écran et les téléphones) et qrcode-generator 1.4.4.

## Mise en ligne avec GitHub Pages

1. Déposer ces fichiers à la racine d'un dépôt public.
2. Settings › Pages › Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Ouvrir `https://<votre-compte>.github.io/<dépôt>/` sur l'ordinateur relié au vidéoprojecteur.

L'écran et les téléphones échangent par un relais MQTT public et gratuit (EMQX, puis HiveMQ, puis Mosquitto en secours), en WebSocket sécurisé. Si le réseau de la salle bloque ces relais, le jeu reste jouable : l'animateur clique la réponse de chaque équipe.
