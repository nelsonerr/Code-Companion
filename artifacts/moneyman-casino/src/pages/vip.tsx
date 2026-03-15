import { AppLayout } from "@/components/layout/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const tiers = [
  { name: "Bronce", req: "$0", cashback: "2%", wlimit: "$2k/día", color: "text-orange-300", bg: "bg-orange-300/10", border: "border-orange-300/20" },
  { name: "Plata", req: "$1,000", cashback: "5%", wlimit: "$5k/día", color: "text-slate-300", bg: "bg-slate-300/10", border: "border-slate-300/20" },
  { name: "Oro", req: "$5,000", cashback: "8%", wlimit: "$10k/día", color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20", pop: true },
  { name: "Platino", req: "$25,000", cashback: "12%", wlimit: "$50k/día", color: "text-cyan-300", bg: "bg-cyan-300/10", border: "border-cyan-300/20" },
  { name: "Diamante", req: "Invitación", cashback: "20%", wlimit: "Ilimitado", color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
];

export default function Vip() {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-16 text-center">
        <Badge className="bg-secondary text-secondary-foreground mb-6 text-sm px-4 py-1 uppercase">Exclusivo</Badge>
        <h1 className="text-5xl md:text-7xl font-display mb-6">CLUB <span className="text-secondary">VIP MONEYMAN</span></h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-16">
          Recompensas reales para jugadores premium. Sube de nivel apostando y desbloquea cashbacks, límites mayores y tu propio gestor de cuenta.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-2 lg:gap-4 max-w-6xl mx-auto">
          {tiers.map((tier, i) => (
            <div key={i} className={`relative flex flex-col p-6 rounded-3xl border transition-all hover:-translate-y-2 ${tier.bg} ${tier.border} ${tier.pop ? 'scale-105 shadow-2xl z-10 box-shadow-neon-gold border-secondary' : 'z-0'}`}>
              {tier.pop && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase">Más Popular</div>}
              
              <div className="mb-6 flex justify-center">
                <img src="/images/vip-badge.png" alt="VIP Badge" className="w-20 h-20 drop-shadow-xl" style={{ filter: `hue-rotate(${i * 45}deg)` }} />
              </div>
              
              <h3 className={`text-2xl font-display uppercase mb-1 ${tier.color}`}>{tier.name}</h3>
              <p className="text-xs text-muted-foreground mb-6">Req: {tier.req}</p>
              
              <div className="space-y-4 mt-auto text-sm text-left">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-muted-foreground">Cashback</span>
                  <span className="font-bold text-white">{tier.cashback}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-muted-foreground">Límite Retiro</span>
                  <span className="font-bold text-white">{tier.wlimit}</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-muted-foreground">Soporte</span>
                  <span className="font-bold text-white">{i >= 2 ? 'Prioritario' : 'Estándar'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 glass-panel max-w-3xl mx-auto p-10 rounded-3xl text-center">
          <h3 className="text-2xl font-display mb-4">¿Listo para ser tratado como la realeza?</h3>
          <p className="text-muted-foreground mb-8">Todos los nuevos registros entran directamente al nivel Bronce. Haz tu primer depósito para comenzar a sumar puntos.</p>
          <Link href="/caja">
            <Button className="h-14 px-10 text-lg font-bold bg-secondary text-secondary-foreground hover:bg-secondary/90 box-shadow-neon-gold rounded-full">
              DEPOSITAR AHORA
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
