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
