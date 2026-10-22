/*! coi-serviceworker v0.1.7 - Guido Zuidhof and contributors, licensed under MIT */
let coepCredentialless = false;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('message', (event) => {
  if (!event.data) {
    return;
  }

  if (event.data.type === 'deregister') {
    event.waitUntil(
      self.registration
        .unregister()
        .then(() => self.clients.matchAll())
        .then((clients) => {
          clients.forEach((client) => client.navigate(client.url));
        }),
    );
  } else if (event.data.type === 'coepCredentialless') {
    coepCredentialless = event.data.value;
  }
});

self.addEventListener('fetch', (event) => {
  const originalRequest = event.request;
  if (
    originalRequest.cache === 'only-if-cached' &&
    originalRequest.mode !== 'same-origin'
  ) {
    return;
  }

  const request =
    coepCredentialless && originalRequest.mode === 'no-cors'
      ? new Request(originalRequest, { credentials: 'omit' })
      : originalRequest;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.status === 0) {
          return response;
        }

        const headers = new Headers(response.headers);
        headers.set(
          'Cross-Origin-Embedder-Policy',
          coepCredentialless ? 'credentialless' : 'require-corp',
        );
        if (!coepCredentialless) {
          headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
        }
        headers.set('Cross-Origin-Opener-Policy', 'same-origin');

        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      })
      .catch((error) => {
        console.error('[Emception COI Service Worker]', error);
        return Response.error();
      }),
  );
});
