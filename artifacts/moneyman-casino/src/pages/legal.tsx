import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Shield, Book, AlertTriangle } from "lucide-react";

export default function Legal() {
  const [activeTab, setActiveTab] = useState('terms');

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-display mb-8 text-center">Información Legal</h1>

        <div className="flex border-b border-border mb-8 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('terms')}
            className={`px-6 py-4 font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === 'terms' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-white'}`}
          >
            <Book className="w-4 h-4 inline mr-2" />
            Términos y Condiciones
          </button>
          <button 
            onClick={() => setActiveTab('privacy')}
            className={`px-6 py-4 font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === 'privacy' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-white'}`}
          >
            <Shield className="w-4 h-4 inline mr-2" />
            Política de Privacidad
          </button>
          <button 
            onClick={() => setActiveTab('responsible')}
            className={`px-6 py-4 font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === 'responsible' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-white'}`}
          >
            <AlertTriangle className="w-4 h-4 inline mr-2" />
            Juego Responsable
          </button>
        </div>

        <div className="prose prose-invert max-w-none text-muted-foreground">
          {activeTab === 'terms' && (
            <div className="animate-in fade-in">
              <h2 className="text-foreground">1. Introducción</h2>
              <p>Bienvenido a MoneyMan Casino (la "Plataforma"). Esta es una aplicación de demostración con fines ilustrativos. No se procesan apuestas, depósitos ni retiros con dinero real.</p>
              
              <h2 className="text-foreground">2. Uso de la Plataforma</h2>
              <p>Al acceder a la Plataforma, aceptas que el contenido proporcionado no constituye un entorno real de apuestas. El uso del sitio está restringido a mayores de 18 años por razones de cumplimiento temático.</p>

              <h2 className="text-foreground">3. Cuentas de Usuario</h2>
              <p>El registro mediante Google se utiliza exclusivamente para mantener el estado local de tus saldos ficticios y preferencias en tu navegador. No almacenamos datos sensibles en servidores remotos de forma permanente.</p>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="animate-in fade-in">
              <h2 className="text-foreground">1. Recopilación de Datos</h2>
              <p>Nuestra plataforma demo utiliza Firebase de Google para la autenticación. La única información que procesamos es el nombre público y correo electrónico provisto por tu cuenta de Google para mostrarlo en la interfaz.</p>
              
              <h2 className="text-foreground">2. Almacenamiento Local</h2>
              <p>Todas las transacciones de demostración, saldos y selecciones de juegos favoritos se almacenan directamente en el `localStorage` de tu navegador. No compartimos esta información con terceros.</p>
            </div>
          )}

          {activeTab === 'responsible' && (
            <div className="animate-in fade-in">
              <h2 className="text-foreground text-destructive">El Juego y la Adicción</h2>
              <p>Aunque esta sea una plataforma de demostración, creemos firmemente en la promoción del juego responsable. El juego puede ser adictivo y tener consecuencias financieras y personales graves si no se controla.</p>
              
              <h2 className="text-foreground">Herramientas de Autoexclusión</h2>
              <p>En plataformas de casino reales, puedes establecer límites de depósito, tiempo de sesión y solicitar bloqueos temporales o definitivos. Si sientes que tienes un problema con el juego, contacta organizaciones profesionales en tu país como Jugadores Anónimos.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
