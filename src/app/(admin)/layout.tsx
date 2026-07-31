import { Shield, BookOpen, Users, Settings, LogOut, UploadCloud, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-border/40 bg-background/95 hidden md:block">
        <div className="flex h-14 items-center border-b border-border/40 px-4">
          <Link href="/admin" className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold">JIT-EDS Admin</span>
          </Link>
        </div>
        <div className="py-4">
          <nav className="space-y-1 px-2">
            <Link href="/admin" className="flex items-center px-3 py-2 text-sm font-medium rounded-md bg-primary/10 text-primary">
              <LayoutDashboard className="mr-3 h-5 w-5" />
              Dashboard
            </Link>
            <Link href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-muted text-muted-foreground">
              <BookOpen className="mr-3 h-5 w-5" />
              Examinations
            </Link>
            <Link href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-muted text-muted-foreground">
              <UploadCloud className="mr-3 h-5 w-5" />
              Paper Upload
            </Link>
            <Link href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-muted text-muted-foreground">
              <Users className="mr-3 h-5 w-5" />
              Center Management
            </Link>
            <Link href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-muted text-muted-foreground">
              <Settings className="mr-3 h-5 w-5" />
              Security Policies
            </Link>
          </nav>
        </div>
        <div className="absolute bottom-0 w-64 border-t border-border/40 p-4">
          <Link href="/login" className="flex items-center text-sm font-medium text-destructive hover:text-destructive/80 transition-colors">
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </Link>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-14 border-b border-border/40 flex items-center justify-between px-4 md:px-8 bg-background/95 backdrop-blur">
          <div className="font-medium text-sm text-muted-foreground">
            Central Examination Authority
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm font-medium">Super Admin: Dr. Sharma</div>
          </div>
        </header>
        <div className="flex-1 p-4 md:p-8 overflow-auto">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
