import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCasinoStore } from "@/store/use-casino-store";

export function AgeGate() {
  const { ageVerified, setAgeVerified } = useCasinoStore();
  const [mounted, setMounted] = useState(false);
  const [rejected, setRejected] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || ageVerified) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Subtle neon glow behind the modal */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-primary/10 rounded-full blur-[100px] -z-10"></div>
          
          <div className="mb-6 flex justify-center text-primary">
            <ShieldAlert size={64} strokeWidth={1.5} />
          </div>

          <h2 className="text-3xl font-display mb-2 text-foreground text-shadow-neon">
            VERIFICACIÓN DE EDAD
          </h2>
          
          {!rejected ? (
            <>
              <p className="text-muted-foreground mb-8">
                El contenido de MoneyMan Casino está restringido a mayores de 18 años. El juego puede causar adicción, juega con responsabilidad.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => setAgeVerified(true)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-6 text-lg box-shadow-neon transition-all hover:scale-105"
                >
                  SÍ, SOY MAYOR DE 18
                </Button>
                <Button 
                  onClick={() => setRejected(true)}
                  variant="outline"
                  className="border-muted-foreground text-muted-foreground hover:text-white hover:bg-destructive/20 hover:border-destructive py-6 text-lg"
                >
                  NO, SALIR
                </Button>
              </div>
            </>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="text-destructive font-medium mb-6">
                Lo sentimos, no puedes acceder a este sitio. Debes tener al menos 18 años de edad.
              </p>
              <Button 
                onClick={() => window.location.href = "https://www.google.com"}
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold"
              >
                CERRAR VENTANA
              </Button>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
