import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Search,
  Menu,
  UserCircle,
  Wallet,
  X,
  LogOut,
  SearchIcon,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCasinoStore } from "@/store/use-casino-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const { user, loginWithGoogle, logout } = useAuth();
  const { balance, currency } = useCasinoStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/juegos", label: "Juegos" },
    { href: "/juegos?cat=en-vivo", label: "En Vivo" },
    { href: "/promos", label: "Promos" },
    { href: "/vip", label: "VIP" },
    { href: "/soporte", label: "Soporte" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-lg border-b border-border">
        {/* Ticker bar */}
        <div className="w-full bg-primary text-primary-foreground py-1 overflow-hidden whitespace-nowrap">
          <div className="animate-[marquee_20s_linear_infinite] inline-block font-medium text-xs tracking-wider uppercase">
            🤑 BONO DE BIENVENIDA 100% HASTA $200 🤑 DEPÓSITOS INSTANTÁNEOS 🤑 RETIROS EN 24 HORAS 🤑 VIP CASHBACK 10% 🤑 +60 MÉTODOS DE PAGO 🤑 MONEYMAN CASINO 🤑
          </div>
        </div>

        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 mr-6 shrink-0 group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-background font-display text-xl group-hover:box-shadow-neon transition-all duration-300">
              M
            </div>
            <span className="font-display text-2xl hidden sm:block tracking-wide group-hover:text-primary transition-colors">
              MONEY<span className="text-primary">MAN</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-primary ${
                  location === link.href
                    ? "text-primary text-shadow-neon"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar juegos..."
                className="w-48 bg-card border-border pl-9 focus-visible:ring-primary h-9 rounded-full"
                onClick={() => {
                  window.location.href = "/juegos";
                }}
              />
            </div>

            {user ? (
              <div className="flex items-center gap-3 bg-card border border-border rounded-full p-1 pr-4">
                <img
                  src={user.photoURL || ""}
                  alt={user.displayName || "User"}
                  className="w-8 h-8 rounded-full"
                />
                <div className="flex flex-col leading-none">
                  <span className="text-xs font-bold truncate max-w-[100px]">
                    {user.displayName}
                  </span>
                  <span className="text-xs text-primary font-mono">
                    {formatCurrency(balance, currency)}
                  </span>
                </div>
                <div className="h-6 w-px bg-border mx-2"></div>
                <Link href="/caja">
                  <Button
                    size="sm"
                    className="h-7 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground font-bold"
                  >
                    <Wallet className="w-3 h-3 mr-1" /> CAJA
                  </Button>
                </Link>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive rounded-full"
                  onClick={logout}
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={loginWithGoogle}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold rounded-full box-shadow-neon"
              >
                ENTRAR
              </Button>
            )}
          </div>

          {/* Mobile Right */}
          <div className="flex lg:hidden items-center gap-3">
            {!user && (
              <Button
                size="sm"
                onClick={loginWithGoogle}
                className="bg-primary text-primary-foreground rounded-full text-xs font-bold"
              >
                ENTRAR
              </Button>
            )}
            {user && (
              <Link href="/caja">
                <Button
                  size="sm"
                  className="bg-primary/20 text-primary rounded-full h-8 px-3"
                >
                  <Wallet className="w-4 h-4 mr-1" />
                  <span className="font-mono text-xs">
                    {formatCurrency(balance, currency)}
                  </span>
                </Button>
              </Link>
            )}
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl border-l border-border flex flex-col"
          >
            <div className="p-4 flex justify-between items-center border-b border-border">
              <span className="font-display text-xl">MENÚ</span>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
              {user && (
                <div className="bg-card border border-border p-4 rounded-xl flex items-center gap-4 mb-4">
                  <img
                    src={user.photoURL || ""}
                    alt="User"
                    className="w-12 h-12 rounded-full border-2 border-primary"
                  />
                  <div>
                    <p className="font-bold">{user.displayName}</p>
                    <p className="text-muted-foreground text-sm">
                      {user.email}
                    </p>
                  </div>
                </div>
              )}

              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-4 bg-card rounded-xl text-lg font-bold uppercase tracking-wider active:bg-primary/10"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pt-8">
                {user ? (
                  <Button
                    variant="destructive"
                    className="w-full py-6 text-lg"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                  >
                    CERRAR SESIÓN
                  </Button>
                ) : (
                  <Button
                    className="w-full py-6 text-lg bg-primary text-primary-foreground font-bold"
                    onClick={() => {
                      loginWithGoogle();
                      setMobileMenuOpen(false);
                    }}
                  >
                    ENTRAR CON GOOGLE
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </>
  );
}
