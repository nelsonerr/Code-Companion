import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { Search, Filter, SlidersHorizontal, Gamepad2 } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { GameCard } from "@/components/ui/GameCard";
import { games, GameCategory } from "@/data/games";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Games() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCat = searchParams.get("cat") as GameCategory | null;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<GameCategory | 'all'>(initialCat || 'all');
  const [provider, setProvider] = useState<string>('all');
  const [sort, setSort] = useState<'popular' | 'new' | 'rtp' | 'az'>('popular');

  const providers = useMemo(() => Array.from(new Set(games.map(g => g.provider))), []);

  const filteredGames = useMemo(() => {
    let result = [...games];
    
    if (search) {
      result = result.filter(g => g.name.toLowerCase().includes(search.toLowerCase()) || g.tags.some(t => t.toLowerCase().includes(search.toLowerCase())));
    }
    if (category !== 'all') {
      result = result.filter(g => g.category === category);
    }
    if (provider !== 'all') {
      result = result.filter(g => g.provider === provider);
    }

    result.sort((a, b) => {
      if (sort === 'new') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (sort === 'rtp') return b.rtp - a.rtp;
      if (sort === 'az') return a.name.localeCompare(b.name);
      return (b.isHot ? 1 : 0) - (a.isHot ? 1 : 0);
    });

    return result;
  }, [search, category, provider, sort]);

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'slots', label: 'Slots' },
    { id: 'ruleta', label: 'Ruleta' },
    { id: 'blackjack', label: 'Blackjack' },
    { id: 'crash', label: 'Crash' },
    { id: 'en-vivo', label: 'En Vivo' },
  ];

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-display mb-8">Lobby de <span className="text-primary">Juegos</span></h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 space-y-8">
            <div className="bg-card border border-border p-5 rounded-2xl">
              <div className="flex items-center gap-2 mb-6 font-display text-xl">
                <SlidersHorizontal className="w-5 h-5 text-primary" /> Filtros
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-muted-foreground uppercase mb-3">Categorías</h3>
                <div className="space-y-1">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setCategory(cat.id as any)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        category === cat.id 
                          ? "bg-primary text-primary-foreground font-bold" 
                          : "hover:bg-white/5"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Providers */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-muted-foreground uppercase mb-3">Proveedor</h3>
                <select 
                  className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                >
                  <option value="all">Todos los proveedores</option>
                  {providers.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <h3 className="text-sm font-bold text-muted-foreground uppercase mb-3">Ordenar por</h3>
                <select 
                  className="w-full bg-background border border-border rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as any)}
                >
                  <option value="popular">Más Populares</option>
                  <option value="new">Nuevos</option>
                  <option value="rtp">Mayor RTP</option>
                  <option value="az">A-Z</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por nombre, temática o característica..." 
                className="w-full bg-card border-border pl-12 h-14 rounded-2xl text-lg focus-visible:ring-primary"
              />
            </div>

            {/* Results Grid */}
            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredGames.map(game => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            ) : (
              <div className="bg-card border border-border rounded-2xl p-16 text-center">
                <Gamepad2 className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-2xl font-display mb-2">No se encontraron juegos</h3>
                <p className="text-muted-foreground mb-6">Prueba con otros filtros o términos de búsqueda.</p>
                <Button onClick={() => { setSearch(""); setCategory("all"); setProvider("all"); }} variant="outline">
                  Limpiar Filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
