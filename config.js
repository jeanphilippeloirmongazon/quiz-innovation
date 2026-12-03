/* Relais Firebase (port web standard 443), facultatif.
   Collez ci-dessous la configuration de votre application web Firebase
   (Console Firebase › Paramètres du projet › Vos applications › Configuration).
   Laissez null pour n'utiliser que les relais MQTT publics. */
window.QUIZ_FIREBASE = null;

/* Pour les essais locaux : ?fb=http://127.0.0.1:9000/?ns=quiz-test */
(function () {
  const u = new URLSearchParams(location.search).get('fb');
  if (u) window.QUIZ_FIREBASE = { apiKey: 'test', projectId: 'quiz-test', databaseURL: u };
})();
