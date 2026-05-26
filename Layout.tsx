import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  Camera, 
  FileText, 
  Home, 
  Menu, 
  Settings, 
  User,
  X,
  LogOut,
  LogIn
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout, loading } = useAuth();

  const navItems = [
    { name: "首頁", path: "/", icon: Home },
    { name: "皮膚檢測", path: "/scan", icon: Camera },
    { name: "分析報告", path: "/report", icon: FileText },
    { name: "歷史記錄", path: "/history", icon: Activity },
    { name: "個人檔案", path: "/profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
            S
          </div>
          <span className="font-bold text-lg text-primary">SkinAI</span>
        </div>
        <div className="flex items-center gap-2">
          {!loading && (
            isAuthenticated ? (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => logout()}
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                登出
              </Button>
            ) : (
              <a href={getLoginUrl()}>
                <Button variant="ghost" size="sm" className="gap-2">
                  <LogIn className="w-4 h-4" />
                  登入
                </Button>
              </a>
            )
          )}
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background pt-20 px-4 animate-in slide-in-from-top-10 fade-in">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button 
                  variant={location === item.path ? "default" : "ghost"} 
                  className="w-full justify-start gap-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r bg-sidebar text-sidebar-foreground h-screen sticky top-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg shadow-primary/20">
            S
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-primary">SkinAI</h1>
            <p className="text-xs text-muted-foreground">智能皮膚檢測系統</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <Button 
                variant={location === item.path ? "default" : "ghost"} 
                className={cn(
                  "w-full justify-start gap-3 font-medium transition-all duration-200",
                  location === item.path 
                    ? "shadow-md shadow-primary/20" 
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-2">
          {!loading && (
            isAuthenticated ? (
              <>
                <div className="px-3 py-2 text-sm text-muted-foreground truncate">
                  {user?.name || "用戶"}
                </div>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground"
                  onClick={() => logout()}
                >
                  <LogOut className="w-5 h-5" />
                  登出
                </Button>
              </>
            ) : (
              <a href={getLoginUrl()} className="block">
                <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground">
                  <LogIn className="w-5 h-5" />
                  登入
                </Button>
              </a>
            )
          )}
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground">
            <Settings className="w-5 h-5" />
            系統設置
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container py-6 md:py-10 max-w-6xl mx-auto animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}
