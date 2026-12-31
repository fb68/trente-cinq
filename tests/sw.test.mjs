import { test } from "node:test"; import assert from "node:assert/strict"; import { readFileSync } from "node:fs"; import vm from "node:vm";
// Joue une demande de fichier avec un réseau et une copie simulés.
const demande = async (reseau, copie) => {
  const ev = {}, cache = { put: async () => {}, addAll: async () => {} };
  vm.runInNewContext(readFileSync(new URL("../dist/sw.js", import.meta.url), "utf8"), { self: { addEventListener: (n, f) => ev[n] = f }, caches: { open: async () => cache, match: async () => copie }, fetch: reseau, location: { origin: "https://x" }, URL, Response, Promise, setTimeout: (f, ms) => setTimeout(f, ms).unref() });
  let r; ev.fetch({ request: { method: "GET", url: "https://x/app.js", mode: "no-cors" }, respondWith: p => r = p, waitUntil() {} }); return (await r).text();
};
test("en ligne : la version du site", async () => assert.equal(await demande(async () => new Response("site"), new Response("copie")), "site"));
test("fichier introuvable : la copie du téléphone", async () => assert.equal(await demande(async () => new Response("404", { status: 404 }), new Response("copie")), "copie"));
test("sans internet : la copie du téléphone", async () => assert.equal(await demande(async () => { throw new Error("hors ligne"); }, new Response("copie")), "copie"));
test("introuvable et aucune copie : la réponse du site", async () => assert.equal(await demande(async () => new Response("404", { status: 404 }), undefined), "404"));
