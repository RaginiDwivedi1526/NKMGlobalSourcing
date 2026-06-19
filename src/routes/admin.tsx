import { createFileRoute, Outlet, Link, useNavigate, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Lock, LayoutDashboard, MessageSquare, Package, LogOut } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Basic local storage auth check for demo purposes
    if (localStorage.getItem("adminAuth") === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      localStorage.setItem("adminAuth", "true");
      setIsAuthenticated(true);
      setError("");
      if (location.pathname === "/admin") {
        navigate({ to: "/admin/products" });
      }
    } else {
      setError("Invalid password");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    setIsAuthenticated(false);
    navigate({ to: "/" });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-5">
        <div className="w-full max-w-md bg-white border border-border rounded-xl shadow-lg p-8">
          <div className="flex justify-center mb-6">
            <div className="h-12 w-12 bg-navy text-gold rounded-full flex items-center justify-center">
              <Lock className="h-6 w-6" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center text-navy mb-2">Admin Access</h1>
          <p className="text-sm text-center text-muted-foreground mb-8">
            Please enter the administrator password to manage your backend.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (hint: admin123)"
                className="w-full px-4 py-3 rounded-lg border border-input focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none transition-all"
              />
              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-gold text-gold-foreground font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-gold/90 transition-colors"
            >
              Login
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-muted-foreground hover:text-navy transition-colors">
              &larr; Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-muted/30 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-navy text-navy-foreground flex-shrink-0 border-r border-border/10 flex flex-col">
        <div className="p-6 border-b border-navy-foreground/10">
          <Link to="/" className="font-display text-xl font-extrabold tracking-tight">
            N<span className="text-gold">K</span>M Admin
          </Link>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-2">
          <Link
            to="/admin/products"
            className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-semibold transition-colors hover:bg-navy-foreground/10 [&.active]:bg-gold [&.active]:text-gold-foreground"
          >
            <Package className="h-4 w-4" /> Products
          </Link>
          <Link
            to="/admin/contacts"
            className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-semibold transition-colors hover:bg-navy-foreground/10 [&.active]:bg-gold [&.active]:text-gold-foreground"
          >
            <MessageSquare className="h-4 w-4" /> Inquiries
          </Link>
        </nav>
        <div className="p-4 border-t border-navy-foreground/10">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-md text-sm font-semibold text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-background">
        <Outlet />
      </main>
    </div>
  );
}
