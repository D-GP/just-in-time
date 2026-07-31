"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Fingerprint, UserCheck, CheckCircle2, AlertTriangle, Printer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DualAuthorizationPage() {
  const router = useRouter();
  
  const [supAuthorized, setSupAuthorized] = useState(false);
  const [obsAuthorized, setObsAuthorized] = useState(false);
  const [decrypting, setDecrypting] = useState(false);
  const [printing, setPrinting] = useState(false);

  const allAuthorized = supAuthorized && obsAuthorized;

  const handleDecryptAndPrint = () => {
    setDecrypting(true);
    // Simulate RAM-only decryption and printing
    setTimeout(() => {
      setDecrypting(false);
      setPrinting(true);
      setTimeout(() => {
        // Redirect back to dashboard after print complete
        router.push("/center");
      }, 3000);
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dual Authorization Required</h2>
        <p className="text-muted-foreground">
          Cryptographic protocol requires both Superintendent and Government Observer to authorize the key reconstruction.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Center Superintendent Panel */}
        <Card className={`relative overflow-hidden transition-all duration-500 ${supAuthorized ? 'border-emerald-500 bg-emerald-500/5' : 'border-primary/20 bg-background/50'}`}>
          {supAuthorized && (
            <div className="absolute top-4 right-4">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
          )}
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <UserCheck className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Center Superintendent</CardTitle>
            <CardDescription>Rajesh Kumar (ID: 1045)</CardDescription>
          </CardHeader>
          <CardContent className="text-center pb-8">
            {!supAuthorized ? (
              <Button 
                variant="outline" 
                className="w-full h-14 text-lg border-primary/50 text-primary hover:bg-primary/10"
                onClick={() => setSupAuthorized(true)}
              >
                <Fingerprint className="mr-2 h-6 w-6" />
                Provide Biometric Auth
              </Button>
            ) : (
              <div className="text-emerald-500 font-medium text-lg flex items-center justify-center space-x-2">
                <span>Identity Verified</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Government Observer Panel */}
        <Card className={`relative overflow-hidden transition-all duration-500 ${obsAuthorized ? 'border-emerald-500 bg-emerald-500/5' : 'border-primary/20 bg-background/50'}`}>
          {obsAuthorized && (
            <div className="absolute top-4 right-4">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
          )}
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Government Observer</CardTitle>
            <CardDescription>Pending Authorization</CardDescription>
          </CardHeader>
          <CardContent className="text-center pb-8">
            {!obsAuthorized ? (
              <Button 
                variant="outline" 
                className="w-full h-14 text-lg border-primary/50 text-primary hover:bg-primary/10"
                onClick={() => setObsAuthorized(true)}
              >
                <Fingerprint className="mr-2 h-6 w-6" />
                Provide Biometric Auth
              </Button>
            ) : (
              <div className="text-emerald-500 font-medium text-lg flex items-center justify-center space-x-2">
                <span>Identity Verified</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center pt-8">
        <AnimatePresence mode="wait">
          {!allAuthorized ? (
            <motion.div
              key="warning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center space-x-2 text-muted-foreground bg-muted/50 px-6 py-3 rounded-full"
            >
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <span>Awaiting dual threshold verification...</span>
            </motion.div>
          ) : (
            <motion.div
              key="action"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md"
            >
              <Button 
                className="w-full h-16 text-xl shadow-lg shadow-primary/20 bg-emerald-600 hover:bg-emerald-700 text-white transition-all relative overflow-hidden"
                disabled={decrypting || printing}
                onClick={handleDecryptAndPrint}
              >
                {decrypting && (
                  <div className="absolute inset-0 bg-emerald-700/50 flex items-center justify-center">
                    <Shield className="mr-2 h-6 w-6 animate-pulse" />
                    Reconstructing Key...
                  </div>
                )}
                {printing && (
                  <div className="absolute inset-0 bg-emerald-700/50 flex items-center justify-center">
                    <Printer className="mr-2 h-6 w-6 animate-bounce" />
                    Secure Printing...
                  </div>
                )}
                {!decrypting && !printing && (
                  <>
                    <Shield className="mr-2 h-6 w-6" />
                    Reconstruct Key & Decrypt Paper
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
