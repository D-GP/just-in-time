"use client";

import { Search, Plus, Shield } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UploadZone } from "@/components/secure-upload/UploadZone";
import { DistrictHeadProvisioning } from "@/components/admin/DistrictHeadProvisioning";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Exam Management Console</h2>
          <p className="text-muted-foreground">
            Manage upcoming examinations, encrypt papers, and assign to centers.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Schedule New Exam
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Paper Upload Widget (Module 4) */}
        <Card className="lg:col-span-1 border-primary/20 bg-background/50 relative overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Secure Paper Upload (E2EE)</span>
            </CardTitle>
            <CardDescription>Upload PDF for AES-256-GCM Encryption</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center pb-8">
            <UploadZone />
          </CardContent>
        </Card>

        {/* Exams List Widget (Module 3) */}
        <Card className="lg:col-span-2 border-primary/20 bg-background/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <CardTitle>Upcoming Examinations</CardTitle>
              <CardDescription>Status of papers across the network.</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search exams..."
                  className="pl-8 bg-background/50 w-64"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Centers</TableHead>
                  <TableHead>Paper Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Advanced Mathematics</TableCell>
                  <TableCell>Today, 10:00 AM</TableCell>
                  <TableCell>1,204</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-emerald-500 text-emerald-500">Encrypted & Sent</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Applied Physics</TableCell>
                  <TableCell>Today, 02:00 PM</TableCell>
                  <TableCell>1,180</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-emerald-500 text-emerald-500">Encrypted & Sent</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Organic Chemistry</TableCell>
                  <TableCell>Tomorrow, 10:00 AM</TableCell>
                  <TableCell>1,250</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-amber-500 text-amber-500">Pending Upload</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      
      {/* Role Management Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <DistrictHeadProvisioning />
        </div>
        
        {/* Placeholder for future features in this grid */}
        <Card className="lg:col-span-2 border-primary/20 bg-background/50 flex flex-col items-center justify-center p-8 text-center text-muted-foreground min-h-[300px]">
          <Shield className="mx-auto h-12 w-12 mb-4 opacity-50 text-primary" />
          <h3 className="text-lg font-medium text-foreground">Cryptographic Key Distribution Matrix</h3>
          <p className="text-sm mt-2 opacity-70">Visualizing passkey shares across districts</p>
          <Badge variant="outline" className="mt-4">Coming Soon</Badge>
        </Card>
      </div>
      
      {/* Network Security Overview */}
      <Card className="border-primary/20 bg-background/50">
        <CardHeader>
          <CardTitle>Network Threat Monitoring</CardTitle>
          <CardDescription>Live telemetry from all examination centers.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Shield className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h4 className="font-semibold text-emerald-500">Network Secure</h4>
                <p className="text-sm text-emerald-500/80">0 Active Alerts across 10,245 Centers</p>
              </div>
            </div>
            <Button variant="outline" className="border-emerald-500 text-emerald-500 hover:bg-emerald-500/10">
              View Global Map
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
