// gen-secrets.mjs — JALANIN LOKAL, JANGAN MASUK REPO / JANGAN DI-UPLOAD.
// Pakai: taruh di folder project, lalu `node gen-secrets.mjs` (Node 18+).
// Output: secrets.enc.js (ini yang boleh di-commit; isinya terenkripsi).
import { webcrypto as w } from "node:crypto";
import readline from "node:readline";
import fs from "node:fs";

const rl = readline.createInterface({ input: process.stdin });
const it = rl[Symbol.asyncIterator]();
const ask = async (q, d = "") => {
  process.stdout.write(q + (d ? ` [${d}]` : "") + ": ");
  const { value } = await it.next();
  return (value ?? "").trim() || d;
};
const norm = (s) => s.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
const b64 = (u) => Buffer.from(u).toString("base64");
const ITER = 600000;
const salt = w.getRandomValues(new Uint8Array(16));

async function key(str) {
  const m = await w.subtle.importKey("raw", new TextEncoder().encode(str), "PBKDF2", false, ["deriveKey"]);
  return w.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITER },
    m, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function enc(str, obj) {
  const k = await key(str), iv = w.getRandomValues(new Uint8Array(12));
  const c = await w.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(JSON.stringify(obj)));
  return { iv: b64(iv), c: b64(new Uint8Array(c)) };
}

console.log("== Secret generator (semua input cuma di komputer lo) ==\n");
const trigger = await ask("Trigger Familiar Face", "babayy rizal");
const full = await ask("Nama lengkap (trigger Core Memory)");
const igU = await ask("Instagram: username");
const igP = await ask("Instagram: password");
const igL = await ask("Instagram: URL tujuan");
const exU = await ask("Ex: username");
const exP = await ask("Ex: password");
const exL = await ask("Ex: link The Only Exception (Enter = link pencarian Spotify)", "https://open.spotify.com/search/The%20Only%20Exception%20Paramore");
rl.close();
if (!full || !igU || !igP || !igL || !exU || !exP) { console.error("\nAda input kosong. Dibatalkan."); process.exit(1); }

const items = [
  [norm(trigger), { type: "t1",
    lines: ["Babayy? kayak familiar deh...", "kamu mau kemana?", "aku mau bicara dulu"],
    ach: ["Familiar Face", "have we met?"] }],
  [norm(full), { type: "name",
    lines: ["um... wait.", "how do you know that name?", "you're not supposed to know that.", "he... he used to be someone really important to me."],
    ach: ["Core Memory", "some songs hit different."] }],
  [norm(igU) + "\n" + igP.trim(), { type: "ig", url: igL }],
  [norm(exU) + "\n" + exP.trim(), { type: "ex", lines: [], url: exL,
    ach: ["Ex-pect the unexpected", "wow... gamon much huh?"] }],
];

const e = [];
for (const [k, o] of items) e.push(await enc(k, o));
for (let i = e.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [e[i], e[j]] = [e[j], e[i]]; }

// self-test: tiap secret harus bisa dibuka lagi
for (const [k, o] of items) {
  const kk = await key(k); let ok = false;
  for (const x of e) {
    try {
      const p = await w.subtle.decrypt({ name: "AES-GCM", iv: Buffer.from(x.iv, "base64") }, kk, Buffer.from(x.c, "base64"));
      ok = JSON.parse(new TextDecoder().decode(p)).type === o.type; if (ok) break;
    } catch {}
  }
  if (!ok) { console.error("Self-test gagal. Jangan dipakai."); process.exit(1); }
}

fs.writeFileSync("secrets.enc.js", "window.SECRETS=" + JSON.stringify({ s: b64(salt), i: ITER, e }) + ";\n");
console.log("\nOK: secrets.enc.js dibuat (4 secret, self-test lolos). Taruh di folder yang sama dengan index.html.");
