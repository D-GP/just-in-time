/**
 * client-crypto.ts
 * 
 * Utility functions for client-side cryptography using the native Web Crypto API.
 * This ensures that exam papers are encrypted in the browser before upload,
 * maintaining a zero-trust architecture.
 */

// Generate a random AES-GCM key for encrypting the exam paper
export async function generateDocumentKey(): Promise<CryptoKey> {
  return await window.crypto.subtle.generateKey(
    {
      name: "AES-GCM",
      length: 256,
    },
    true, // extractable, so we can wrap it or send it (securely)
    ["encrypt", "decrypt"]
  );
}

// Compute SHA-256 hash of a file for integrity verification
export async function computeFileHash(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hashHex;
}

// Encrypt the file using AES-GCM
export async function encryptFile(
  file: File,
  key: CryptoKey
): Promise<{ ciphertext: Blob; iv: Uint8Array }> {
  // Initialization Vector (IV) should be unique for every encryption
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const buffer = await file.arrayBuffer();

  const encryptedBuffer = await window.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv,
    },
    key,
    buffer
  );

  // Return the encrypted data as a Blob
  return {
    ciphertext: new Blob([encryptedBuffer], { type: "application/octet-stream" }),
    iv,
  };
}

// Utility to export the AES key so it can be encrypted (wrapped) with a public key later
export async function exportKey(key: CryptoKey): Promise<Uint8Array> {
  const exported = await window.crypto.subtle.exportKey("raw", key);
  return new Uint8Array(exported);
}
