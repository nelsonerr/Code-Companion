import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { Play, Heart, Lock, ChevronLeft, RefreshCw } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { games } from "@/data/games";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCasinoStore } from "@/store/use-casino-store";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import NotFound from "./not-found";

export default function GameDetail() {
  const [match, params] = useRoute("/juego/:id");
  const [, navigate] = useLocation();
  const game = games.find(g => g.id === params?.id);
  const { toggleFavorite, isFavorite, balance } = useCasinoStore();
  const { user, loginWithGoogle } = useAuth();
  const { toast } = useToast();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.id]);

  if (!game) return <NotFound />;

  const fav = isFavorite(game.id);

  const handlePlay = () => {
    if (!user) {
      toast({ title: "Inicia sesión para jugar", description: "Debes iniciar sesión con Google para acceder a los juegos.", variant: "destructive" });
      loginWithGoogle();
      return;
    }
    if (balance <= 0) {
      toast({ title: "Saldo insuficiente", description: "Necesitas tener saldo en tu cuenta para jugar. Ve a la Caja y realiza un depósito.", variant: "destructive" });
      navigate("/caja");
      return;
    }
    setIsPlaying(true);
  };

  const isLocked = !user || balance <= 0;

  const relatedGames = games.filter(g => g.id !== game.id).slice(0, 3);

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => window.history.back()} className="mb-6 -ml-4 text-muted-foreground hover:text-white">
          <ChevronLeft className="w-5 h-5 mr-1" /> Volver a Juegos
        </Button>

        {!isPlaying ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Thumbnail & Actions */}
            <div className="lg:col-span-2">
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={game.image} alt={game.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  {isLocked ? (
                    <div className="text-center">
                      <div className="w-20 h-20 rounded-full bg-black/60 border border-white/20 flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-white font-bold text-xl mb-2">
                        {!user ? "Inicia sesión para jugar" : "Deposita para jugar"}
                      </p>
                      <p className="text-white/70 text-sm mb-6 max-w-xs mx-auto">
                        {!user ? "Necesitas una cuenta para acceder a este juego." : "Necesitas saldo en tu cuenta para poder jugar."}
                      </p>
                      <Button
                        onClick={handlePlay}
                        className="h-14 px-10 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary rounded-full box-shadow-neon"
                      >
                        {!user ? "ENTRAR CON GOOGLE" : "REALIZAR DEPÓSITO"}
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={handlePlay}
                      className="h-20 px-10 text-2xl font-bold bg-primary text-primary-foreground hover:bg-primary rounded-full box-shadow-neon transition-transform hover:scale-110"
                    >
                      <Play className="w-8 h-8 mr-3 fill-current" /> JUGAR AHORA
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Info Panel */}
            <div className="bg-card border border-border rounded-3xl p-8 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-display">{game.name}</h2>
                <button
                  onClick={() => { if (!user) { loginWithGoogle(); return; } toggleFavorite(game.id); }}
                  className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center hover:border-accent transition-colors"
                >
                  <Heart className={`w-6 h-6 transition-colors ${fav ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <Badge className="bg-background text-foreground border border-border uppercase">{game.provider}</Badge>
                <Badge className="bg-background text-foreground border border-border uppercase">{game.category}</Badge>
                {game.isNew && <Badge className="bg-primary/20 text-primary border-none uppercase">Nuevo</Badge>}
                {game.isHot && <Badge className="bg-destructive/20 text-destructive border-none uppercase">Hot</Badge>}
                {game.isJackpot && <Badge className="bg-secondary/20 text-secondary border-none uppercase">Jackpot</Badge>}
              </div>

              <p className="text-muted-foreground mb-8 leading-relaxed">{game.description}</p>

              <div className="grid grid-cols-2 gap-4 mt-auto">
                <div className="bg-background border border-border p-4 rounded-xl">
                  <div className="text-xs text-muted-foreground mb-1 uppercase font-bold">RTP</div>
                  <div className="text-xl font-mono text-primary">{game.rtp}%</div>
                </div>
                <div className="bg-background border border-border p-4 rounded-xl">
                  <div className="text-xs text-muted-foreground mb-1 uppercase font-bold">Volatilidad</div>
                  <div className="text-xl font-medium">{game.volatility}</div>
                </div>
                <div className="bg-background border border-border p-4 rounded-xl col-span-2">
                  <div className="text-xs text-muted-foreground mb-1 uppercase font-bold">Apuesta Mínima</div>
                  <div className="text-xl font-mono">${game.minBet.toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Playing state */
          <div className="w-full bg-black border border-border rounded-3xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-500">
            <div className="h-14 bg-card border-b border-border flex items-center justify-between px-6">
              <div className="font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                EN VIVO: {game.name}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground text-sm font-mono">Saldo: <span className="text-primary font-bold">${balance.toFixed(2)}</span></span>
                <Button size="sm" variant="outline" onClick={() => setIsPlaying(false)} className="h-8 text-xs">
                  SALIR
                </Button>
              </div>
            </div>
            <div className="aspect-video w-full flex flex-col items-center justify-center bg-gradient-to-b from-card to-background relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #00FF85 0%, transparent 50%), radial-gradient(circle at 80% 50%, #FF2BD6 0%, transparent 50%)' }} />
              <RefreshCw className="w-16 h-16 text-primary/50 animate-spin mb-6" style={{ animationDuration: '3s' }} />
              <h3 className="font-display text-3xl text-primary mb-2">CONECTANDO AL PROVEEDOR</h3>
              <p className="text-muted-foreground font-mono">Cargando {game.name} desde {game.provider}...</p>
              <p className="text-xs text-muted-foreground mt-4 max-w-md text-center opacity-60">La conexión con el servidor del juego está siendo establecida. Esto puede tomar unos momentos.</p>
            </div>
          </div>
        )}

        {/* Related Games */}
        {!isPlaying && (
          <div className="mt-16">
            <h3 className="text-2xl font-display mb-6">También te puede gustar</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedGames.map(g => (
                <div key={g.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-colors cursor-pointer" onClick={() => navigate(`/juego/${g.id}`)}>
                  <div className="aspect-video overflow-hidden">
                    <img src={g.image} alt={g.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">{g.provider}</p>
                    <p className="font-bold">{g.name}</p>
                    <p className="text-xs text-primary font-mono mt-1">RTP: {g.rtp}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
