import { Link, useLocation } from "wouter";
import { Heart, Play, Lock } from "lucide-react";
import { Game } from "@/data/games";
import { useCasinoStore } from "@/store/use-casino-store";
import { useAuth } from "@/hooks/use-auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function GameCard({ game }: { game: Game }) {
  const { toggleFavorite, isFavorite, balance } = useCasinoStore();
  const { user, loginWithGoogle } = useAuth();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const fav = isFavorite(game.id);

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      toast({
        title: "Inicia sesión para jugar",
        description: "Debes iniciar sesión con Google para acceder a los juegos.",
        variant: "destructive"
      });
      loginWithGoogle();
      return;
    }
    if (balance <= 0) {
      toast({
        title: "Saldo insuficiente",
        description: "Necesitas tener saldo en tu cuenta para jugar. Realiza un depósito primero.",
        variant: "destructive"
      });
      navigate("/caja");
      return;
    }
    navigate(`/juego/${game.id}`);
  };

  const isLocked = !user || balance <= 0;

  return (
    <div className="group relative bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 flex flex-col">
      {/* Tags */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {game.isNew && <Badge className="bg-primary text-primary-foreground font-bold border-none uppercase text-[10px]">Nuevo</Badge>}
        {game.isHot && <Badge className="bg-destructive text-white font-bold border-none uppercase text-[10px]">Hot</Badge>}
        {game.isJackpot && <Badge className="bg-secondary text-secondary-foreground font-bold border-none uppercase text-[10px]">Jackpot</Badge>}
      </div>

      {/* Favorite Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          if (!user) { loginWithGoogle(); return; }
          toggleFavorite(game.id);
        }}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-black/80"
      >
        <Heart className={`w-4 h-4 transition-colors ${fav ? "fill-accent text-accent" : "text-white"}`} />
      </button>

      {/* Thumbnail */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        <img
          src={game.image}
          alt={game.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm bg-background/40">
          <Button
            onClick={handlePlay}
            className={`w-auto px-8 font-bold rounded-full ${
              isLocked
                ? 'bg-muted-foreground/50 text-white cursor-pointer'
                : 'bg-primary text-primary-foreground hover:bg-primary box-shadow-neon'
            }`}
          >
            {isLocked ? (
              <><Lock className="w-4 h-4 mr-2" /> {!user ? 'INICIAR SESIÓN' : 'DEPOSITAR'}</>
            ) : (
              <><Play className="w-4 h-4 mr-2 fill-current" /> JUGAR</>
            )}
          </Button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{game.provider}</p>
          <h3 className="font-bold text-foreground truncate">{game.name}</h3>
        </div>
        <div className="flex justify-between items-center mt-4 text-xs font-mono text-muted-foreground">
          <span>RTP: <span className="text-primary">{game.rtp}%</span></span>
          <span className="capitalize text-right">{game.volatility}</span>
        </div>
      </div>
    </div>
  );
}
