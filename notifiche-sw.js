// Tocco su una notifica di Eventyr: torna all'app (o la apre) sulla pagina giusta.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const link = (e.notification.data && e.notification.data.link) || '';
  const url = new URL('/eventyr/' + link, self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((finestre) => {
    for (const f of finestre) {
      if (f.url.startsWith(self.location.origin + '/eventyr/')) { f.focus(); if (link) f.navigate(url); return; }
    }
    return self.clients.openWindow(url);
  }));
});

// Notifiche anche con l'app chiusa (Firebase Cloud Messaging, quando è attivo): mostra il messaggio arrivato.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = {}; }
  const x = d.data || d;
  const n = d.notification || {};
  const titolo = x.titolo || n.title || 'Eventyr';
  const testo = x.testo || n.body || '';
  e.waitUntil(self.registration.showNotification(titolo, {
    body: testo, tag: x.tag || undefined, icon: '/eventyr/icon-192.png', badge: '/eventyr/favicon-32.png', data: { link: x.link || '' },
  }));
});
