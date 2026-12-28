// Quem ainda está com a versão antiga (que não sabia avisar de atualização) passa direto para a nova.
// Daqui em diante a troca é pedida pela página, em src/aparelho.js.
self.addEventListener('install', e => e.waitUntil((async () => {
  if (await caches.has('xadrezim-avisa')) return;
  await caches.open('xadrezim-avisa');
  if (self.registration.active) await self.skipWaiting();
})()));
