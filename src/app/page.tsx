import Link from "next/link";
import { Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="flex max-w-md flex-col items-center justify-center space-y-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Shield className="h-10 w-10 text-primary" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            JIT-EDS
          </h1>
          <p className="text-muted-foreground text-lg">
            Just-In-Time Encrypted Delivery System
          </p>
          <div className="inline-block rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive">
            Restricted Access
          </div>
        </div>

        <Link
          href="/login"
          className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Secure Login Portal
        </Link>
      </div>
    </div>
  );
}
