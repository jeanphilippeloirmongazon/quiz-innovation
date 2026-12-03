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

## Relais Firebase (facultatif, port 443)

Certains réseaux (entreprise, école) bloquent les ports 8084, 8884 et 8081 des relais MQTT publics.
Le quiz peut alors passer par une base Firebase Realtime Database gratuite, sur le port web standard.

1. Créez un projet sur https://console.firebase.google.com puis une Realtime Database (Europe, mode verrouillé).
2. Onglet Règles, collez puis publiez :
   `{"rules":{"quiz":{"$code":{".read":true,".write":true}}}}`
3. Paramètres du projet › Vos applications › Web, copiez l'objet `firebaseConfig` dans `config.js`
   à la place de `null` (`window.QUIZ_FIREBASE = { ... };`).

L'écran et les téléphones utilisent alors Firebase et les relais MQTT en même temps.
