import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, CreditCard, LogIn, ChevronRight } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { GameCard } from "@/components/ui/GameCard";
import { Button } from "@/components/ui/button";
import { games } from "@/data/games";

export default function Home() {
  const [jackpot, setJackpot] = useState(12450890.50);

  useEffect(() => {
    const interval = setInterval(() => {
      setJackpot(prev => prev + (Math.random() * 5.5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const featuredGames = games.filter(g => g.isHot).slice(0, 8);
  const liveGames = games.filter(g => g.category === 'en-vivo').slice(0, 3);

  return (
    <AppLayout>
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Abstract Background via CSS */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.3),var(--color-background)),url('/images/hero-bg.png')] bg-cover bg-center bg-no-repeat z-0" />
        
        {/* Animated Particles */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-[20%] left-[10%] w-32 h-32 bg-primary rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
          <div className="absolute top-[60%] right-[20%] w-48 h-48 bg-accent rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-primary/20 text-primary border-primary/50 mb-6 font-mono text-sm px-3 py-1">
                PREMIUM ONLINE CASINO
              </Badge>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-white leading-[0.9] mb-6 text-shadow-neon">
                EL CASINO DONDE <br/>
                MANDA EL <span className="text-primary">DINERO</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Slots exclusivas, ruleta en vivo y mesas VIP. Únete ahora con tu cuenta de Google y vive la experiencia definitiva.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/juegos">
                  <Button className="w-full sm:w-auto text-lg h-14 px-8 font-bold bg-primary text-primary-foreground hover:bg-primary/90 box-shadow-neon transition-transform hover:scale-105 rounded-xl">
                    VER TODOS LOS JUEGOS
                  </Button>
                </Link>
                <Link href="/caja">
                  <Button variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 font-bold border-white/20 hover:bg-white/10 hover:border-white/40 rounded-xl bg-black/20 backdrop-blur-md">
                    DEPÓSITOS Y RETIROS
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Jackpot Counter */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-16 inline-flex flex-col p-6 rounded-2xl glass-panel border-primary/30 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
              <span className="text-primary font-bold text-sm tracking-[0.2em] mb-2 z-10 uppercase">
                Jackpot Progresivo Total
              </span>
              <div className="font-display text-4xl md:text-6xl text-white tracking-wider z-10 text-shadow-neon-gold">
                ${jackpot.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED GAMES */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-display mb-2">Juegos <span className="text-primary">Destacados</span></h2>
              <p className="text-muted-foreground">Los favoritos de nuestros jugadores VIP.</p>
            </div>
            <Link href="/juegos" className="hidden sm:flex items-center text-primary font-bold hover:underline">
              Ver todos <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
          
          <Link href="/juegos" className="sm:hidden mt-8 block">
            <Button variant="outline" className="w-full font-bold">Ver todos los juegos</Button>
          </Link>
        </div>
      </section>

      {/* WHY MONEYMAN */}
      <section className="py-20 bg-card border-y border-border relative overflow-hidden">
        {/* Glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-primary/5 blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display mb-4">Por qué elegir <span className="text-primary">MoneyMan</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">La plataforma de entretenimiento premium con los mejores juegos y las mejores condiciones para ganar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <ShieldCheck className="w-8 h-8" />, title: "Seguridad SSL 256-bit", desc: "Todas tus transacciones están protegidas con cifrado bancario de nivel militar." },
              { icon: <Zap className="w-8 h-8" />, title: "Pagos Instantáneos", desc: "Depósitos confirmados en segundos. Retiros procesados en menos de 24 horas." },
              { icon: <CreditCard className="w-8 h-8" />, title: "+60 Métodos de Pago", desc: "Bancos locales, tarjetas y billeteras de más de 15 países disponibles." },
              { icon: <LogIn className="w-8 h-8" />, title: "Google Login Seguro", desc: "Acceso en un clic con tu cuenta de Google. Sin contraseñas complicadas." },
            ].map((feature, i) => (
              <div key={i} className="glass-panel p-8 rounded-2xl text-center group hover:-translate-y-2 transition-transform duration-300 hover:border-primary/50">
                <div className="w-16 h-16 mx-auto bg-background rounded-full flex items-center justify-center text-primary mb-6 border border-primary/20 group-hover:box-shadow-neon transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE CASINO */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[url('/images/live-roulette.png')] bg-cover bg-center opacity-30 mask-image-to-l pointer-events-none" style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black)' }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-12 max-w-lg">
            <Badge className="bg-accent text-white mb-4 border-none">NUEVO</Badge>
            <h2 className="text-4xl md:text-5xl font-display mb-4">Casino <span className="text-accent">En Vivo</span></h2>
            <p className="text-muted-foreground text-lg">Siente la adrenalina con nuestros crupieres en alta definición.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {liveGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>{children}</span>;
}
