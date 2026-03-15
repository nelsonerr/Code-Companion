import { AppLayout } from "@/components/layout/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Clock } from "lucide-react";

export default function Promos() {
  const { toast } = useToast();

  const handleClaim = () => {
    toast({
      title: "🎁 Bono Reclamado",
      description: "El bono simulado ha sido añadido a tu cuenta demo.",
    });
  };

  const promos = [
    { title: "Bono de Bienvenida", desc: "100% de bonificación en tu primer depósito hasta $200. ¡Duplica tus chances!", code: "WELCOME100", tag: "NUEVOS USUARIOS", type: "primary" },
    { title: "Viernes de Giros", desc: "Deposita $50 y obtén 50 Giros Gratis en Gates of Olympus.", code: "FREE50", tag: "SEMANAL", type: "accent" },
    { title: "Cashback Fin de Semana", desc: "Recupera el 10% de tus pérdidas netas del fin de semana.", code: "AUTOMÁTICO", tag: "VIP", type: "secondary" },
    { title: "Recarga Relámpago", desc: "50% extra en cualquier depósito realizado hoy antes de la medianoche.", code: "FLASH50", tag: "TIEMPO LIMITADO", type: "primary" },
  ];

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-6xl font-display mb-4 text-center">Promociones <span className="text-primary">Activas</span></h1>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">No te pierdas de nuestras recompensas exclusivas. Aplican términos y condiciones.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {promos.map((promo, i) => (
            <div key={i} className="flex flex-col sm:flex-row bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/50 transition-colors">
              <div className={`sm:w-1/3 p-6 flex flex-col justify-center items-center text-center relative overflow-hidden bg-${promo.type}/10`}>
                {/* Background image mockup */}
                <div className="absolute inset-0 bg-[url('/images/promo-banner.png')] bg-cover bg-center opacity-30 mix-blend-screen" />
                <Badge className={`bg-${promo.type} text-${promo.type}-foreground border-none uppercase text-[10px] mb-2 z-10`}>{promo.tag}</Badge>
                <div className="font-mono font-bold text-sm bg-black/50 px-3 py-1 rounded border border-white/20 z-10">
                  Código: <span className={`text-${promo.type}`}>{promo.code}</span>
                </div>
              </div>
              
              <div className="sm:w-2/3 p-6 flex flex-col">
                <h3 className="text-2xl font-display mb-2">{promo.title}</h3>
                <p className="text-muted-foreground text-sm mb-6">{promo.desc}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="w-3 h-3 mr-1" /> Expira en: 12h 45m
                  </div>
                  <Button onClick={handleClaim} variant={i % 2 === 0 ? "default" : "outline"} className={i % 2 === 0 ? `bg-${promo.type} text-${promo.type}-foreground` : ""}>
                    Reclamar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
