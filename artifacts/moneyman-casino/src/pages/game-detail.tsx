import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { Play, Heart, AlertCircle, Info, ChevronLeft } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { games } from "@/data/games";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCasinoStore } from "@/store/use-casino-store";
import NotFound from "./not-found";

export default function GameDetail() {
  const [match, params] = useRoute("/juego/:id");
  const game = games.find(g => g.id === params?.id);
  const { toggleFavorite, isFavorite } = useCasinoStore();
  
  const [isPlaying, setIsPlaying] = useState(false);
  
  useEffect(() => {
    window.scrollTo(0,0);
  }, [params?.id]);

  if (!game) return <NotFound />;

  const fav = isFavorite(game.id);

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => window.history.back()} className="mb-6 -ml-4 text-muted-foreground hover:text-white">
          <ChevronLeft className="w-5 h-5 mr-1" /> Volver
        </Button>

        {!isPlaying ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Thumbnail & Actions */}
            <div className="lg:col-span-2">
              <div className={`relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br ${game.color} border border-white/10 flex items-center justify-center shadow-2xl`}>
                <h1 className="font-display text-5xl md:text-7xl text-white text-center px-4 leading-none opacity-90 drop-shadow-2xl">
                  {game.name}
                </h1>
                
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
                  <Button 
                    onClick={() => setIsPlaying(true)}
                    className="h-20 px-10 text-2xl font-bold bg-primary text-primary-foreground hover:bg-primary rounded-full box-shadow-neon transition-transform hover:scale-110"
                  >
                    <Play className="w-8 h-8 mr-3 fill-current" /> JUGAR DEMO
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: Info Panel */}
            <div className="bg-card border border-border rounded-3xl p-8 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-display">{game.name}</h2>
                <button 
                  onClick={() => toggleFavorite(game.id)}
                  className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center hover:border-accent transition-colors"
                >
                  <Heart className={`w-6 h-6 transition-colors ${fav ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <Badge className="bg-background text-foreground border border-border uppercase">{game.provider}</Badge>
                <Badge className="bg-background text-foreground border border-border uppercase">{game.category}</Badge>
                {game.tags.map(t => (
                  <Badge key={t} className="bg-primary/20 text-primary border-none uppercase">{t}</Badge>
                ))}
              </div>

              <p className="text-muted-foreground mb-8 leading-relaxed">
                {game.description}
              </p>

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
          /* "Playing" State - Fake iframe/game container */
          <div className="w-full bg-black border border-border rounded-3xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-500">
            <div className="h-14 bg-card border-b border-border flex items-center justify-between px-6">
              <div className="font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                MODO DEMO: {game.name}
              </div>
              <Button size="sm" variant="outline" onClick={() => setIsPlaying(false)} className="h-8 text-xs">
                SALIR DEL JUEGO
              </Button>
            </div>
            <div className="aspect-video w-full flex flex-col items-center justify-center bg-gradient-to-b from-card to-background relative overflow-hidden">
               {/* Faux game loading animation */}
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none"></div>
               <div className="w-24 h-24 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-8"></div>
               <h3 className="font-display text-3xl text-primary mb-2">CONECTANDO AL PROVEEDOR</h3>
               <p className="text-muted-foreground font-mono">Conectando con {game.provider}...</p>
               <div className="mt-8 px-6 py-3 bg-secondary/20 text-secondary rounded-lg border border-secondary flex items-center gap-2 max-w-md text-sm">
                 <Info className="w-5 h-5 shrink-0" />
                 Este es un demo simulado. No se están apostando fondos reales.
               </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
