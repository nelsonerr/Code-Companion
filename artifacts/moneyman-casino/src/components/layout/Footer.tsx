import { Link } from "wouter";
import { useCasinoStore } from "@/store/use-casino-store";

export function Footer() {
  const { currency, setCurrency } = useCasinoStore();

  return (
    <footer className="bg-card border-t border-border mt-20 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-background font-display text-xl">
                M
              </div>
              <span className="font-display text-2xl tracking-wide">
                MONEY<span className="text-primary">MAN</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              El casino en línea líder donde el entretenimiento premium se encuentra con pagos instantáneos (simulados). Exclusivo para mayores de edad.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground mr-2">MONEDA (VISTA):</span>
              {['USD', 'EUR', 'MXN'].map(c => (
                <button
                  key={c}
                  onClick={() => setCurrency(c as any)}
                  className={`text-xs px-2 py-1 rounded border transition-all ${
                    currency === c 
                      ? "bg-primary text-primary-foreground border-primary font-bold" 
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg mb-4 text-foreground">JUEGOS</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/juegos?cat=slots" className="hover:text-primary transition-colors">Tragamonedas</Link></li>
              <li><Link href="/juegos?cat=ruleta" className="hover:text-primary transition-colors">Ruleta</Link></li>
              <li><Link href="/juegos?cat=blackjack" className="hover:text-primary transition-colors">Blackjack</Link></li>
              <li><Link href="/juegos?cat=en-vivo" className="hover:text-primary transition-colors">Casino En Vivo</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-4 text-foreground">ENLACES</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/promos" className="hover:text-primary transition-colors">Promociones</Link></li>
              <li><Link href="/vip" className="hover:text-primary transition-colors">Club VIP</Link></li>
              <li><Link href="/caja" className="hover:text-primary transition-colors">Depósitos / Retiros</Link></li>
              <li><Link href="/soporte" className="hover:text-primary transition-colors">Centro de Soporte</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-4 text-foreground">LEGAL</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/legal" className="hover:text-primary transition-colors">Términos y Condiciones</Link></li>
              <li><Link href="/legal" className="hover:text-primary transition-colors">Política de Privacidad</Link></li>
              <li><Link href="/legal" className="hover:text-primary transition-colors">Juego Responsable</Link></li>
              <li>
                <div className="mt-4 flex gap-2">
                  <div className="w-10 h-10 border border-muted-foreground rounded-full flex items-center justify-center font-bold text-muted-foreground">+18</div>
                  <div className="w-10 h-10 border border-muted-foreground rounded-full flex items-center justify-center font-bold text-muted-foreground">SSL</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} MoneyMan Casino. Todos los derechos reservados. DEMO APP.</p>
          <div className="flex gap-4 opacity-50 grayscale">
            {/* Mock payment methods visually */}
            <div className="h-6 w-10 bg-white rounded flex items-center justify-center text-black font-bold">V</div>
            <div className="h-6 w-10 bg-white rounded flex items-center justify-center text-black font-bold">M</div>
            <div className="h-6 w-10 bg-white rounded flex items-center justify-center text-black font-bold">A</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
