"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Fingerprint, KeyRound, ArrowRight, Mail, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"credentials" | "otp" | "biometric">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  
  // Specific states for the Board Head flow
  const [expectedPasskey, setExpectedPasskey] = useState("");
  const [simulatedEmailContent, setSimulatedEmailContent] = useState<{to: string, passkey: string} | null>(null);

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Board Head Specific Flow
    if (email === "gowthampnair7@gmail.com") {
      // Generate a secure 6-digit passkey
      const passkey = Math.floor(100000 + Math.random() * 900000).toString();
      setExpectedPasskey(passkey);
      
      // Simulate sending the email
      setSimulatedEmailContent({
        to: email,
        passkey: passkey
      });
      
      setStep("otp");
      return;
    }

    // Default flow for other roles (e.g., District Heads will use a similar passkey flow in a real system)
    setStep("otp");
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Verify Board Head Passkey
    if (email === "gowthampnair7@gmail.com") {
      if (otp !== expectedPasskey) {
        alert("Invalid Passkey!");
        return;
      }
    }
    
    setStep("biometric");
  };

  const handleBiometricAuth = () => {
    // Simulate successful WebAuthn/Biometric flow
    setTimeout(() => {
      // Route based on role
      if (email === "gowthampnair7@gmail.com") {
        router.push("/admin"); // Board Head goes to secure upload dashboard
      } else {
        router.push("/center"); // Others go to center dashboard for now
      }
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      {/* Simulated Email Notification Widget */}
      <AnimatePresence>
        {simulatedEmailContent && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-8 left-1/2 z-50 w-full max-w-sm bg-background border border-primary/30 rounded-lg shadow-2xl p-4 flex gap-4 items-start"
          >
            <div className="bg-primary/20 p-2 rounded-full">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-sm">New Email Received</h4>
              <p className="text-xs text-muted-foreground mt-1">To: {simulatedEmailContent.to}</p>
              <div className="mt-2 bg-muted p-2 rounded text-sm font-mono text-center tracking-widest bg-primary/10 text-primary">
                {simulatedEmailContent.passkey}
              </div>
            </div>
            <button onClick={() => setSimulatedEmailContent(null)} className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-md border-primary/20 bg-background/60 backdrop-blur-xl shadow-2xl relative z-10">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">
              JIT-EDS Secure Access
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Level 4 Authorized Personnel Only
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              {step === "credentials" && (
                <motion.form
                  key="credentials"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleCredentialsSubmit}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="email">Official ID / Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="officer@exams.gov (Try gowthampnair7@gmail.com)"
                      required
                      className="bg-background/50"
                    />
                  </div>
                  {email !== "gowthampnair7@gmail.com" && (
                    <div className="space-y-2">
                      <Label htmlFor="password">Passphrase</Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required={email !== "gowthampnair7@gmail.com"}
                        className="bg-background/50"
                      />
                    </div>
                  )}
                  {email === "gowthampnair7@gmail.com" && (
                    <div className="text-sm text-primary/80 bg-primary/10 p-2 rounded border border-primary/20">
                      Board Head Detected: Passkey will be generated and sent to email.
                    </div>
                  )}
                  <Button type="submit" className="w-full mt-4">
                    Authenticate
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.form>
              )}

              {step === "otp" && (
                <motion.form
                  key="otp"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleOtpSubmit}
                  className="space-y-4 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <KeyRound className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="otp" className="text-lg">
                      {email === "gowthampnair7@gmail.com" ? "Enter Email Passkey" : "Enter Secure Token"}
                    </Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      {email === "gowthampnair7@gmail.com" 
                        ? `A highly secure passkey was sent to ${email}.`
                        : "A 6-digit code has been sent to your registered device."}
                    </p>
                    <Input
                      id="otp"
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={6}
                      className="text-center text-2xl tracking-widest bg-background/50 h-14"
                      placeholder="••••••"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full mt-4">
                    Verify Passkey
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.form>
              )}

              {step === "biometric" && (
                <motion.div
                  key="biometric"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6 text-center"
                >
                  <div className="space-y-2">
                    <Label className="text-lg">WebAuthn / Hardware Key</Label>
                    <p className="text-sm text-muted-foreground">
                      Please insert your physical security key or use biometric authentication.
                    </p>
                  </div>
                  
                  <div className="flex justify-center py-8">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 2 
                      }}
                    >
                      <Fingerprint className="h-24 w-24 text-primary" />
                    </motion.div>
                  </div>

                  <Button 
                    type="button" 
                    variant="outline" 
                    className="w-full border-primary/50 text-primary hover:bg-primary/10"
                    onClick={handleBiometricAuth}
                  >
                    Tap to Authorize
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
          <CardFooter className="flex justify-center text-xs text-muted-foreground">
            Connection Secured via TLS 1.3 • AES-256-GCM
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
