import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const ALGORITHM = "aes-256-gcm";
const ENVELOPE_VERSION = "v1";
const IV_LENGTH = 12;

/**
 * Decodes a 32-byte encryption key from either 64-character hex or standard base64.
 * Fails loudly instead of silently deriving a weak key.
 */
export function parseEncryptionKey(rawKey: string): Buffer {
  const trimmed = rawKey.trim();
  if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
    return Buffer.from(trimmed, "hex");
  }
  const decoded = Buffer.from(trimmed, "base64");
  if (decoded.length === 32) {
    return decoded;
  }
  throw new Error(
    "TIFLOW_ENCRYPTION_KEY must be a 32-byte key encoded as 64 hex chars or base64"
  );
}

/**
 * Encrypts sensitive portal session state or opt-in credentials using AES-256-GCM.
 * Returns a self-contained envelope: v1:<iv_b64>:<tag_b64>:<ciphertext_b64>
 */
export function encryptSecret(plaintext: string, rawKey: string): string {
  const key = parseEncryptionKey(rawKey);
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, key, iv);

  const encrypted = Buffer.concat([
    cipher.update(plaintext, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  return [
    ENVELOPE_VERSION,
    iv.toString("base64"),
    tag.toString("base64"),
    encrypted.toString("base64"),
  ].join(":");
}

/**
 * Decrypts an envelope produced by encryptSecret.
 * Throws if the key is wrong, the format is invalid, or the ciphertext was tampered with.
 */
export function decryptSecret(envelope: string, rawKey: string): string {
  const parts = envelope.split(":");
  if (parts.length !== 4 || parts[0] !== ENVELOPE_VERSION) {
    throw new Error("Invalid encrypted secret envelope format");
  }

  const [, ivB64, tagB64, cipherB64] = parts;
  if (!ivB64 || !tagB64 || !cipherB64) {
    throw new Error("Incomplete encrypted secret envelope");
  }

  const key = parseEncryptionKey(rawKey);
  const iv = Buffer.from(ivB64, "base64");
  const tag = Buffer.from(tagB64, "base64");
  const ciphertext = Buffer.from(cipherB64, "base64");

  const decipher = createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(tag);

  const decrypted = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}

export function encryptJson(value: unknown, rawKey: string): string {
  return encryptSecret(JSON.stringify(value), rawKey);
}

export function decryptJson<T>(envelope: string, rawKey: string): T {
  return JSON.parse(decryptSecret(envelope, rawKey)) as T;
}
