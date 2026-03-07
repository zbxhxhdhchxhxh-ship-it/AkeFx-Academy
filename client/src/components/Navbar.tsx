import { Link, useLocation } from "wouter";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { useAuth } from "@/hooks/use-auth";
import { useContent } from "@/hooks/use-content";
import { Button } from "@/components/ui/button";
import { LogIn, Menu, X, ShieldCheck, User } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthDialog } from "./AuthDialog";
import { UserSettings } from "./UserSettings";
import { getUserData } from "@/lib/user-storage";

export function Navbar() {
  const [location] = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { data: siteName } = useContent("site_name");
  const { data: siteLogo } = useContent("site_logo");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [userAuth, setUserAuth] = useState(getUserData());
  const [refreshKey, setRefreshKey] = useState(0);

  const siteNameText = siteName?.content || "AkeFx Academy";
  const logoUrl = siteLogo?.content;

  // Monitor auth dialog close to refresh user data
  useEffect(() => {
    if (!authDialogOpen) {
      setUserAuth(getUserData());
    }
  }, [authDialogOpen]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/#about", label: "Biz haqimizda" },
    { href: "/#mentors", label: "Mentors" },
    { href: "/#branches", label: "Fillialarimiz" },
    { href: "/#news", label: "Yangiliklar" },
  ];

  const handleScroll = (id: string) => {
    setMobileMenuOpen(false);
    if (id === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.querySelector(id.replace("/", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between pointer-events-auto shadow-sm">
        <Link href="/" className="font-display font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity flex items-center gap-2">
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className="w-8 h-8 rounded-lg object-cover" />
          ) : (
            <div className="w-8 h-8 bg-foreground rounded-lg"></div>
          )}
          {siteNameText}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (link.href.startsWith("/#")) {
                  e.preventDefault();
                  handleScroll(link.href);
                }
              }}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location === link.href ? "text-primary font-bold" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <LangToggle />
          <ThemeToggle />
          {userAuth?.isAuthenticated ? (
            <div className="flex items-center gap-2">
              <button onClick={() => setSettingsOpen(true)}>
                <Button variant="outline" size="sm" className="gap-2 rounded-full">
                  <User className="w-4 h-4" />
                  {userAuth.name}
                </Button>
              </button>
            </div>
          ) : (
            <button onClick={() => setAuthDialogOpen(true)}>
              <Button size="sm" className="rounded-full gap-2 px-6">
                <LogIn className="w-4 h-4" />
                Login
              </Button>
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-4 right-4 glass rounded-2xl p-6 pointer-events-auto flex flex-col gap-4 shadow-xl md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("/#")) {
                    e.preventDefault();
                    handleScroll(link.href);
                  } else {
                    setMobileMenuOpen(false);
                  }
                }}
                className="text-lg font-medium p-2 hover:bg-muted rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="h-px bg-border my-2" />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <ThemeToggle />
                <LangToggle />
              </div>
              {userAuth?.isAuthenticated ? (
                <button onClick={() => setSettingsOpen(true)} className="w-full">
                  <Button size="sm" className="rounded-full w-full gap-2">
                    <User className="w-4 h-4" />
                    {userAuth.name}
                  </Button>
                </button>
              ) : (
                <button onClick={() => setAuthDialogOpen(true)}>
                  <Button size="sm" className="rounded-full w-full">Login</Button>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AuthDialog 
        open={authDialogOpen} 
        onOpenChange={setAuthDialogOpen}
        onSignupSuccess={() => {
          setUserAuth(getUserData());
          setRefreshKey(prev => prev + 1);
        }}
        onLoginSuccess={() => {
          setUserAuth(getUserData());
          setRefreshKey(prev => prev + 1);
        }}
      />
      <UserSettings 
        open={settingsOpen} 
        onOpenChange={setSettingsOpen}
        onLogout={() => {
          setUserAuth(null);
          setRefreshKey(prev => prev + 1);
        }}
      />
    </nav>
  );
}
