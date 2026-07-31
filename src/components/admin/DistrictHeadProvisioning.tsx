"use client";

import { useState } from "react";
import { UserPlus, Mail, ShieldCheck, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function DistrictHeadProvisioning() {
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [email, setEmail] = useState("");
  
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [simulatedEmail, setSimulatedEmail] = useState<{to: string, name: string, passkey: string} | null>(null);

  const handleProvision = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProvisioning(true);

    // Simulate backend provisioning and email sending
    setTimeout(() => {
      const passkey = Math.floor(100000 + Math.random() * 900000).toString();
      setSimulatedEmail({
        to: email,
        name: name,
        passkey: passkey
      });
      setIsProvisioning(false);
      setName("");
      setDistrict("");
      setEmail("");
    }, 1500);
  };

  return (
    <Card className="border-primary/20 bg-background/50 relative">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <UserPlus className="h-5 w-5 text-primary" />
          <span>Provision District Head</span>
        </CardTitle>
        <CardDescription>Generate a secure passkey for a new district coordinator.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleProvision} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dh-name">Full Name</Label>
              <Input
                id="dh-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                required
                className="bg-background/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dh-district">District</Label>
              <Input
                id="dh-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Central District"
                required
                className="bg-background/50"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dh-email">Official Email Address</Label>
            <Input
              id="dh-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="coordinator@district.exams.gov"
              required
              className="bg-background/50"
            />
          </div>
          
          <Button type="submit" disabled={isProvisioning} className="w-full mt-2">
            {isProvisioning ? (
              <span className="flex items-center">
                <div className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin mr-2" />
                Generating & Sending...
              </span>
            ) : (
              <span className="flex items-center">
                <ShieldCheck className="mr-2 h-4 w-4" />
                Provision Access & Send Passkey
              </span>
            )}
          </Button>
        </form>
      </CardContent>

      {/* Simulated Email Notification Widget */}
      <AnimatePresence>
        {simulatedEmail && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-4 left-4 right-4 z-50 bg-background border border-emerald-500/50 rounded-lg shadow-xl p-4 flex gap-4 items-start"
          >
            <div className="bg-emerald-500/20 p-2 rounded-full">
              <Mail className="h-5 w-5 text-emerald-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-sm text-emerald-500">Email Sent to District Head</h4>
              <p className="text-xs text-muted-foreground mt-1">To: {simulatedEmail.to}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Dear {simulatedEmail.name}, your secure access passkey is:</p>
              <div className="mt-2 bg-emerald-500/10 p-2 rounded text-sm font-mono text-center tracking-widest text-emerald-500 font-bold">
                {simulatedEmail.passkey}
              </div>
            </div>
            <button onClick={() => setSimulatedEmail(null)} className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
