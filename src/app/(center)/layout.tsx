import { ShieldAlert, User, LogOut } from "lucide-react";
import Link from "next/link";

export default function CenterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center px-4">
          <div className="mr-4 flex">
            <Link href="/center" className="mr-6 flex items-center space-x-2">
              <ShieldAlert className="h-6 w-6 text-primary" />
              <span className="hidden font-bold sm:inline-block">
                JIT-EDS Center Portal
              </span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              {/* Optional Search or Breadcrumbs */}
            </div>
            <nav className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm font-medium">
                <User className="h-4 w-4" />
                <span className="hidden md:block">Sup. Rajesh Kumar (Center: 1045)</span>
              </div>
              <Link
                href="/login"
                className="flex items-center space-x-2 text-sm font-medium text-destructive hover:text-destructive/80 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden md:block">Emergency Lock</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8">
        <div className="container max-w-screen-xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
