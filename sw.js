// The book is no longer on this address. This worker never installs, so a phone that saved the book keeps its own copy and its own worker.
self.addEventListener('install',e=>e.waitUntil(Promise.reject(new Error('the book is no longer on this address'))));
