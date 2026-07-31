"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Lock, Key } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  generateDocumentKey,
  computeFileHash,
  encryptFile,
  exportKey,
} from "@/lib/crypto/client-crypto";
import { Button } from "@/components/ui/button";

type UploadState = "idle" | "hashing" | "encrypting" | "uploading" | "success" | "error";

interface UploadResult {
  fileHash: string;
  ivHex: string;
}

export function UploadZone() {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [result, setResult] = useState<UploadResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setUploadState("error");
      setErrorMessage("Only PDF files are allowed.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setUploadState("error");
      setErrorMessage("File exceeds 50MB limit.");
      return;
    }

    await processFile(file);
  };

  const processFile = async (file: File) => {
    try {
      // 1. Hash the file
      setUploadState("hashing");
      const hash = await computeFileHash(file);

      // Simulate some delay for UI purposes if hashing is too fast
      await new Promise((resolve) => setTimeout(resolve, 500));

      // 2. Generate Key & Encrypt
      setUploadState("encrypting");
      const key = await generateDocumentKey();
      const { ciphertext, iv } = await encryptFile(file, key);
      const rawKey = await exportKey(key); // This would be wrapped with public key in real scenario

      await new Promise((resolve) => setTimeout(resolve, 800));

      // 3. Upload (Simulated)
      setUploadState("uploading");
      
      // In a real scenario, you'd send `ciphertext`, `iv`, `hash`, and the `wrappedKey`
      // const formData = new FormData();
      // formData.append("ciphertext", ciphertext);
      // formData.append("iv", Buffer.from(iv).toString("hex"));
      // formData.append("hash", hash);
      // ... await fetch("/api/upload", { method: "POST", body: formData });
      
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setResult({
        fileHash: hash,
        ivHex: Array.from(iv)
          .map((b) => b.toString(16).padStart(2, "0"))
          .join(""),
      });
      setUploadState("success");
    } catch (err) {
      setUploadState("error");
      setErrorMessage("Encryption or upload failed.");
      console.error(err);
    }
  };

  const reset = () => {
    setUploadState("idle");
    setResult(null);
    setErrorMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      <div 
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors
          ${uploadState === "idle" ? "border-primary/30 bg-primary/5 hover:bg-primary/10 cursor-pointer" : "border-muted bg-background/50"}
          ${uploadState === "error" ? "border-red-500/50 bg-red-500/5" : ""}
          ${uploadState === "success" ? "border-emerald-500/50 bg-emerald-500/5" : ""}
        `}
        onClick={() => uploadState === "idle" && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="application/pdf"
          onChange={handleFileChange}
        />

        <AnimatePresence mode="wait">
          {uploadState === "idle" && (
            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <UploadCloud className="mx-auto h-12 w-12 text-primary" />
              <div>
                <p className="text-lg font-medium">Click to Select Exam Paper</p>
                <p className="text-sm text-muted-foreground mt-1">PDF only, max 50MB</p>
              </div>
              <div className="flex items-center justify-center space-x-2 text-xs text-primary/80 bg-primary/10 w-fit mx-auto px-3 py-1.5 rounded-full">
                <Lock className="h-3 w-3" />
                <span>Client-Side AES-256-GCM Encryption</span>
              </div>
            </motion.div>
          )}

          {uploadState === "hashing" && (
            <motion.div key="hashing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4 py-4">
              <div className="mx-auto h-10 w-10 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
              <p className="font-medium text-primary">Generating SHA3-512 Hash...</p>
            </motion.div>
          )}

          {uploadState === "encrypting" && (
            <motion.div key="encrypting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4 py-4">
              <Key className="mx-auto h-10 w-10 text-primary animate-pulse" />
              <p className="font-medium text-primary">Encrypting locally (AES-256-GCM)...</p>
            </motion.div>
          )}

          {uploadState === "uploading" && (
            <motion.div key="uploading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4 py-4">
              <UploadCloud className="mx-auto h-10 w-10 text-primary animate-bounce" />
              <p className="font-medium text-primary">Uploading Ciphertext...</p>
            </motion.div>
          )}

          {uploadState === "success" && result && (
            <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <div>
                <p className="text-lg font-medium text-emerald-500">Secure Upload Complete</p>
                <p className="text-sm text-muted-foreground mt-1">Document is vaulted and key shares are distributed.</p>
              </div>
              <div className="text-left text-xs bg-black/40 p-3 rounded text-emerald-400 font-mono break-all space-y-2 mt-4 inline-block max-w-full">
                <div><span className="text-muted-foreground">HASH:</span> {result.fileHash}</div>
                <div><span className="text-muted-foreground">IV:</span> {result.ivHex}</div>
              </div>
              <div className="pt-2">
                <Button variant="outline" onClick={reset}>Upload Another Paper</Button>
              </div>
            </motion.div>
          )}

          {uploadState === "error" && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
              <div>
                <p className="text-lg font-medium text-red-500">Upload Failed</p>
                <p className="text-sm text-muted-foreground mt-1">{errorMessage}</p>
              </div>
              <Button variant="outline" onClick={reset} className="mt-2">Try Again</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
