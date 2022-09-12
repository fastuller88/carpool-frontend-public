import { APP_URL_HOME } from "../app.config"

console.log("Service Worker Loaded...");

self.addEventListener("push", e => {
  const data = e.data.json();
  console.log("Push Recieved: ", data.title);
  let title = data.title;
  let body = data.body;
  self.registration.showNotification(data.title, {
    body: body,
    icon: "/static/img/email/simplelogo.png",
    // badge: "https://vayallevando.com/static/img/logos/logofooterthin.png",
  });
});

// self.addEventListener('push', function(event) {
//   console.log('[Service Worker] Push Received.');
//   console.log(`[Service Worker] Push had this data: "${event.data.text()}"`);

//   const title = 'Push Codelab';
//   const options = {
//     body: 'Yay it works.',
//     icon:  "https://vayallevando.com/static/img/logos/logofooterthin.png",
//     badge: 'images/badge.png'
//   };

//   event.waitUntil(self.registration.showNotification(title, options));
// });


self.addEventListener('notificationclick', function(event) {
  console.log('[Service Worker] Notification click Received.');
  event.notification.close();
  event.waitUntil(
    clients.openWindow(`${APP_URL_HOME}/nobody/admin/messages/list`)
  );
});


// self.addEventListener("pushsubscriptionchange", event => {
//   event.waitUntil(swRegistration.pushManager.subscribe(event.oldSubscription.options)
//     .then(subscription => {
//       console.log(subscription.endpoint)
//     })
//   );
// }, false);



