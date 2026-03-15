import { AppLayout } from "@/components/layout/AppLayout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, Mail, HelpCircle } from "lucide-react";

export default function Support() {
  const { toast } = useToast();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensaje Enviado",
      description: "Hemos recibido tu consulta simulada. Te contactaremos pronto.",
    });
    (e.target as HTMLFormElement).reset();
  };

  const handleLiveChat = () => {
    toast({
      title: "Conectando...",
      description: "Agente de soporte simulado se conectará en breve.",
    });
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <h1 className="text-4xl md:text-6xl font-display mb-12 text-center">Centro de <span className="text-accent">Soporte</span></h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glass-panel p-6 rounded-2xl text-center">
            <MessageCircle className="w-10 h-10 mx-auto text-accent mb-4" />
            <h3 className="font-bold text-lg mb-2">Chat en Vivo</h3>
            <p className="text-sm text-muted-foreground mb-4">Atención 24/7 para consultas urgentes.</p>
            <Button onClick={handleLiveChat} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Iniciar Chat</Button>
          </div>
          <div className="glass-panel p-6 rounded-2xl text-center">
            <Mail className="w-10 h-10 mx-auto text-primary mb-4" />
            <h3 className="font-bold text-lg mb-2">Email</h3>
            <p className="text-sm text-muted-foreground mb-4">soporte@moneymancasino.demo</p>
            <Button variant="outline" className="w-full" onClick={() => window.location.href="mailto:test@test.com"}>Enviar Correo</Button>
          </div>
          <div className="glass-panel p-6 rounded-2xl text-center">
            <HelpCircle className="w-10 h-10 mx-auto text-secondary mb-4" />
            <h3 className="font-bold text-lg mb-2">Centro de Ayuda</h3>
            <p className="text-sm text-muted-foreground mb-4">Guías y tutoriales completos.</p>
            <Button variant="outline" className="w-full">Ver Guías</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* FAQ */}
          <div>
            <h2 className="text-3xl font-display mb-6">Preguntas Frecuentes</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">¿Cómo realizo un depósito (demo)?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Ve a la sección de "Caja" una vez que hayas iniciado sesión, selecciona la cantidad y utiliza cualquier número de tarjeta ficticio (ej. 16 ceros).
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">¿Es seguro jugar aquí?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Completamente. Este es un entorno de demostración que no procesa dinero real. Todos los fondos son simulados.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">¿Cuánto tardan los retiros?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  En nuestra plataforma demo, los retiros simulados se procesan instantáneamente y se reflejan en tu historial al momento.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">¿Cómo subo de nivel VIP?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  En un entorno real, tu nivel sube automáticamente según tu volumen de depósitos y apuestas. Para el nivel Diamante, requieres invitación directa.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border p-8 rounded-3xl">
            <h2 className="text-2xl font-display mb-6">Envíanos un mensaje</h2>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Nombre</label>
                <Input required placeholder="Tu nombre" className="bg-background" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Correo electrónico</label>
                <Input required type="email" placeholder="correo@ejemplo.com" className="bg-background" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Asunto</label>
                <select className="w-full bg-background border border-border rounded-md h-10 px-3 text-sm focus:ring-1 outline-none">
                  <option>Problemas con Depósito</option>
                  <option>Retiros</option>
                  <option>Juegos que no cargan</option>
                  <option>Otros</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Mensaje</label>
                <Textarea required placeholder="¿En qué podemos ayudarte?" className="bg-background min-h-[120px]" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 mt-4">
                ENVIAR MENSAJE
              </Button>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
