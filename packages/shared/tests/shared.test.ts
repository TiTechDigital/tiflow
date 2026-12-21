import test from "node:test";
import assert from "node:assert/strict";
import {
  decryptJson,
  decryptSecret,
  encryptJson,
  encryptSecret,
  maskHtmlForAi,
  maskPersonalData,
  parseEncryptionKey,
  RepairProposalSchema,
  RobotStepSchema,
} from "../src/index.js";

const TEST_KEY = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
const OTHER_KEY = "fedcba9876543210fedcba9876543210fedcba9876543210fedcba9876543210";

test("AES-256-GCM encrypt/decrypt round-trip preserves session state", () => {
  const session = {
    cookies: [{ name: "sid", value: "secret-cookie-123", domain: "portal.local" }],
    approvedBy: "cliente",
  };
  const encrypted = encryptJson(session, TEST_KEY);
  assert.ok(encrypted.startsWith("v1:"));
  assert.ok(!encrypted.includes("secret-cookie-123"));

  const decrypted = decryptJson<typeof session>(encrypted, TEST_KEY);
  assert.deepEqual(decrypted, session);
});

test("AES-256-GCM rejects wrong key and tampered ciphertext", () => {
  const envelope = encryptSecret("sensitive-portal-token", TEST_KEY);
  assert.throws(() => decryptSecret(envelope, OTHER_KEY));

  const parts = envelope.split(":");
  const tamperedCipher = Buffer.from(parts[3] ?? "", "base64");
  if (tamperedCipher[0] !== undefined) {
    tamperedCipher[0] ^= 0xff;
  }
  const tampered = [parts[0], parts[1], parts[2], tamperedCipher.toString("base64")].join(":");
  assert.throws(() => decryptSecret(tampered, TEST_KEY));
});

test("parseEncryptionKey rejects weak or malformed keys", () => {
  assert.throws(() => parseEncryptionKey("short-key"));
  assert.equal(parseEncryptionKey(TEST_KEY).length, 32);
});

test("maskPersonalData redacts emails, IBANs, Codice Fiscale, P.IVA, phones", () => {
  const raw =
    "Contatto: mario.rossi@example.it Tel: +39 350 9205365 CF: RSSMRA80A01F205X P.IVA: 01234567890 IBAN: IT60X0542811101000000123456";
  const masked = maskPersonalData(raw);

  assert.ok(!masked.includes("mario.rossi@example.it"));
  assert.ok(!masked.includes("350 9205365"));
  assert.ok(!masked.includes("RSSMRA80A01F205X"));
  assert.ok(!masked.includes("01234567890"));
  assert.ok(!masked.includes("IT60X0542811101000000123456"));
  assert.ok(masked.includes("[EMAIL_MASKED]"));
  assert.ok(masked.includes("[CF_MASKED]"));
  assert.ok(masked.includes("[IBAN_MASKED]"));
});

test("maskHtmlForAi removes scripts and masks input/textarea values", () => {
  const html = `
    <script>window.secret="abc";</script>
    <form>
      <input type="password" name="pwd" value="SuperSecret!123" placeholder="Password" />
      <textarea name="notes">Nota per mario@azienda.it</textarea>
      <nav><a data-nav="doc-contabili">Documenti contabili</a></nav>
    </form>
  `;
  const masked = maskHtmlForAi(html);
  assert.ok(!masked.includes("SuperSecret!123"));
  assert.ok(!masked.includes("window.secret"));
  assert.ok(!masked.includes("mario@azienda.it"));
  assert.ok(masked.includes('value="[MASKED]"'));
  assert.ok(masked.includes("Documenti contabili"));
});

test("Zod schemas validate RobotStep and RepairProposal at runtime", () => {
  const step = RobotStepSchema.parse({
    id: "step-1",
    action: "click",
    primarySelector: "a[data-nav='doc-contabili']",
    intent: "Apri la lista delle note di credito",
    expectedState: "table.documents",
  });
  assert.equal(step.timeoutMs, 5_000);

  assert.throws(() =>
    RepairProposalSchema.parse({
      newSelector: "a.docs",
      explanationIt: "Cambio menu",
      explanationEn: "Menu changed",
      confidence: 1.5, // invalid > 1
    })
  );
});
