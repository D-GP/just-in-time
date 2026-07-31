"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Printer, Wifi, Clock, Lock, ShieldAlert, Key } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function CenterDashboard() {
  const router = useRouter();
  
  // Simulated countdown for 15 minutes to exam (Time-Locked Release)
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const isUnlockable = timeLeft <= 900; // Unlockable 15 mins before

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Center Dashboard</h2>
        <p className="text-muted-foreground">
          Monitor your center's security status and manage today's examinations.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-background/50 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Authentication Status</CardTitle>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">Verified</div>
            <p className="text-xs text-muted-foreground">Center Sup. & Observer Present</p>
          </CardContent>
        </Card>
        
        <Card className="bg-background/50 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Printer Status</CardTitle>
            <Printer className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">Online & Secure</div>
            <p className="text-xs text-muted-foreground">Printer ID: PRN-8273-SEC</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network / GPS</CardTitle>
            <Wifi className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">Secured</div>
            <p className="text-xs text-muted-foreground">IP & Location Verified</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Threat Level</CardTitle>
            <ShieldAlert className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">Zero</div>
            <p className="text-xs text-muted-foreground">No anomalies detected</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-4 border-primary/20 bg-background/50">
          <CardHeader>
            <CardTitle>Today's Examinations</CardTitle>
            <CardDescription>Scheduled encrypted papers for Center 1045.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Scheduled Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Advanced Mathematics</TableCell>
                  <TableCell>10:00 AM</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-emerald-500 text-emerald-500">Ready for Decryption</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Applied Physics</TableCell>
                  <TableCell>02:00 PM</TableCell>
                  <TableCell>
                    <Badge variant="outline">Time-Locked</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-3 border-primary/50 bg-primary/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>Time-Locked Release</span>
            </CardTitle>
            <CardDescription>Advanced Mathematics - Paper Code: MAT-402</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-2 py-4">
              <div className="text-6xl font-black tracking-tighter text-primary font-mono tabular-nums">
                {formatTime(timeLeft)}
              </div>
              <div className="text-sm font-medium text-muted-foreground">
                Time Remaining to Exam Start
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Encryption Integrity</span>
                <span className="text-emerald-500">100% SHA3-512 Valid</span>
              </div>
              <Progress value={100} className="h-2 bg-muted" />
            </div>
          </CardContent>
          <CardFooter className="relative z-10">
            <Button 
              className="w-full h-12 text-lg shadow-lg shadow-primary/20" 
              disabled={!isUnlockable}
              onClick={() => router.push("/center/authorize")}
            >
              {isUnlockable ? (
                <>
                  <Key className="mr-2 h-5 w-5" />
                  Initiate Decryption Protocol
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-5 w-5" />
                  Locked (Wait for Time-Release)
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
