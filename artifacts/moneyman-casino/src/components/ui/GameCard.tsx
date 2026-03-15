import { Link } from "wouter";
import { Heart, Play } from "lucide-react";
import { Game } from "@/data/games";
import { useCasinoStore } from "@/store/use-casino-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function GameCard({ game }: { game: Game }) {
  const { toggleFavorite, isFavorite } = useCasinoStore();
  const fav = isFavorite(game.id);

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
        onClick={(e) => { e.preventDefault(); toggleFavorite(game.id); }}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-black/80"
      >
        <Heart className={`w-4 h-4 transition-colors ${fav ? "fill-accent text-accent" : "text-white"}`} />
      </button>

      {/* Thumbnail */}
      <div className={`relative aspect-[4/3] w-full bg-gradient-to-br ${game.color} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
        <span className="font-display text-4xl text-white/90 transform group-hover:scale-110 transition-transform duration-500 text-center px-4 leading-none">
          {game.name}
        </span>

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm bg-background/40">
          <Link href={`/juego/${game.id}`} className="w-full px-6">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary font-bold rounded-full box-shadow-neon">
              <Play className="w-4 h-4 mr-2 fill-current" /> JUGAR (DEMO)
            </Button>
          </Link>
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
          <span className="capitalize text-right">{game.category}</span>
        </div>
      </div>
    </div>
  );
}
