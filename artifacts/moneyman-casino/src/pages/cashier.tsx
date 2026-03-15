import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Wallet, ArrowDownToLine, ArrowUpFromLine, Clock, CreditCard as CreditCardIcon, AlertCircle } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useCasinoStore } from "@/store/use-casino-store";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { formatCurrency } from "@/lib/utils";
import { format } from "date-fns";

const depositSchema = z.object({
  amount: z.coerce.number().min(10, "Mínimo $10").max(5000, "Máximo $5000"),
  cardNumber: z.string().regex(/^\d{16}$/, "Debe tener 16 dígitos"),
  cardName: z.string().min(3, "Nombre requerido"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato MM/AA"),
  cvv: z.string().regex(/^\d{3,4}$/, "CVV inválido"),
  terms: z.literal(true, { errorMap: () => ({ message: "Debes aceptar los términos" }) })
});

export default function Cashier() {
  const { user, loginWithGoogle } = useAuth();
  const { balance, currency, deposit, withdraw, transactions } = useCasinoStore();
  const { toast } = useToast();
  const [tab, setTab] = useState<'deposit' | 'withdraw' | 'history'>('deposit');
  const [isProcessing, setIsProcessing] = useState(false);

  const depositForm = useForm<z.infer<typeof depositSchema>>({
    resolver: zodResolver(depositSchema),
    defaultValues: { amount: 100, cardNumber: "", cardName: "", expiry: "", cvv: "", terms: undefined }
  });

  const [withdrawAmount, setWithdrawAmount] = useState<string>("");

  if (!user) {
    return (
      <AppLayout>
        <div className="container mx-auto px-4 py-20 min-h-[60vh] flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center mb-6 border border-border">
            <Wallet className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-4xl font-display mb-4">Acceso a Caja Restringido</h2>
          <p className="text-muted-foreground mb-8 max-w-md">Inicia sesión con Google para realizar depósitos y retiros en tu cuenta de MoneyMan.</p>
          <Button onClick={loginWithGoogle} className="bg-primary text-primary-foreground font-bold px-8 h-12 text-lg box-shadow-neon">
            ENTRAR CON GOOGLE
          </Button>
        </div>
      </AppLayout>
    );
  }

  const onDeposit = async (data: z.infer<typeof depositSchema>) => {
    setIsProcessing(true);
    // Simulating network delay
    await new Promise(r => setTimeout(r, 1500));
    deposit(data.amount);
    setIsProcessing(false);
    depositForm.reset();
    toast({
      title: "✅ Depósito Aprobado",
      description: `Se han añadido ${formatCurrency(data.amount, currency)} a tu cuenta. (Demo)`,
    });
  };

  const onWithdraw = async () => {
    const amount = Number(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({ title: "Error", description: "Cantidad inválida", variant: "destructive" });
      return;
    }
    if (amount > balance) {
      toast({ title: "Error", description: "Saldo insuficiente", variant: "destructive" });
      return;
    }

    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 1500));
    withdraw(amount);
    setIsProcessing(false);
    setWithdrawAmount("");
    toast({
      title: "✅ Retiro en Proceso",
      description: `Se ha solicitado el retiro de ${formatCurrency(amount, currency)}. (Demo)`,
    });
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 bg-card p-6 md:p-8 rounded-3xl border border-border shadow-lg">
          <div className="flex items-center gap-6 mb-6 md:mb-0">
            <img src={user.photoURL || ""} alt="Avatar" className="w-20 h-20 rounded-full border-4 border-primary/20" />
            <div>
              <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm mb-1">Cajero VIP</p>
              <h2 className="text-3xl font-display">{user.displayName}</h2>
            </div>
          </div>
          <div className="text-center md:text-right bg-background p-6 rounded-2xl border border-primary/20 min-w-[250px]">
            <p className="text-muted-foreground text-sm uppercase font-bold mb-1">Saldo Disponible</p>
            <p className="font-mono text-4xl text-primary font-bold text-shadow-neon">{formatCurrency(balance, currency)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Menu */}
          <div className="lg:col-span-1 space-y-2">
            <Button 
              variant={tab === 'deposit' ? 'default' : 'ghost'} 
              className={`w-full justify-start h-14 text-base font-bold ${tab === 'deposit' ? 'bg-primary text-primary-foreground' : ''}`}
              onClick={() => setTab('deposit')}
            >
              <ArrowDownToLine className="w-5 h-5 mr-3" /> Depósito
            </Button>
            <Button 
              variant={tab === 'withdraw' ? 'default' : 'ghost'} 
              className={`w-full justify-start h-14 text-base font-bold ${tab === 'withdraw' ? 'bg-secondary text-secondary-foreground' : ''}`}
              onClick={() => setTab('withdraw')}
            >
              <ArrowUpFromLine className="w-5 h-5 mr-3" /> Retiro
            </Button>
            <Button 
              variant={tab === 'history' ? 'default' : 'ghost'} 
              className={`w-full justify-start h-14 text-base font-bold ${tab === 'history' ? 'bg-accent text-accent-foreground' : ''}`}
              onClick={() => setTab('history')}
            >
              <Clock className="w-5 h-5 mr-3" /> Historial
            </Button>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 bg-card border border-border p-6 md:p-8 rounded-3xl min-h-[500px]">
            
            {tab === 'deposit' && (
              <div className="max-w-md animate-in fade-in duration-300">
                <h3 className="text-2xl font-display mb-6">Realizar Depósito</h3>
                <div className="bg-primary/10 border border-primary/30 p-4 rounded-xl flex gap-3 mb-8">
                  <AlertCircle className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm text-primary/90">Este es un entorno de demostración. No ingreses datos de tarjetas reales. La transacción será simulada.</p>
                </div>

                <Form {...depositForm}>
                  <form onSubmit={depositForm.handleSubmit(onDeposit)} className="space-y-6">
                    <FormField
                      control={depositForm.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monto (USD)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-lg">$</span>
                              <Input type="number" {...field} className="pl-8 text-lg font-mono h-14 bg-background" />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-4">
                      <FormField
                        control={depositForm.control}
                        name="cardNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Número de Tarjeta Ficticia</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <CreditCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                <Input placeholder="0000 0000 0000 0000" maxLength={16} {...field} className="pl-10 font-mono bg-background" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={depositForm.control}
                        name="cardName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre en Tarjeta</FormLabel>
                            <FormControl>
                              <Input placeholder="JUAN PEREZ" className="uppercase bg-background" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={depositForm.control}
                          name="expiry"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Expiración</FormLabel>
                              <FormControl>
                                <Input placeholder="MM/AA" maxLength={5} className="font-mono bg-background" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={depositForm.control}
                          name="cvv"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>CVV</FormLabel>
                              <FormControl>
                                <Input placeholder="123" maxLength={4} type="password" className="font-mono bg-background" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <FormField
                      control={depositForm.control}
                      name="terms"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 border border-border rounded-xl">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm font-normal">
                              Entiendo que esto es una simulación y acepto los términos de uso.
                            </FormLabel>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    />

                    <Button type="submit" disabled={isProcessing} className="w-full h-14 text-lg font-bold bg-primary text-primary-foreground box-shadow-neon">
                      {isProcessing ? "PROCESANDO..." : "CONFIRMAR DEPÓSITO SIMULADO"}
                    </Button>
                  </form>
                </Form>
              </div>
            )}

            {tab === 'withdraw' && (
              <div className="max-w-md animate-in fade-in duration-300">
                <h3 className="text-2xl font-display mb-6">Solicitar Retiro</h3>
                
                <div className="bg-background border border-border p-6 rounded-2xl mb-8 text-center">
                  <p className="text-muted-foreground text-sm uppercase mb-1">Disponible para retiro</p>
                  <p className="text-3xl font-mono text-secondary font-bold">{formatCurrency(balance, currency)}</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Monto a retirar (USD)</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-lg">$</span>
                      <Input 
                        type="number" 
                        value={withdrawAmount}
                        onChange={e => setWithdrawAmount(e.target.value)}
                        className="pl-8 text-lg font-mono h-14 bg-background" 
                        placeholder="0.00"
                        max={balance}
                      />
                    </div>
                    <div className="flex gap-2 mt-2">
                      {[25, 50, 100].map(pct => (
                        <Button key={pct} type="button" variant="outline" size="sm" onClick={() => setWithdrawAmount((balance * (pct/100)).toFixed(0))} className="flex-1 text-xs">
                          {pct}%
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 border border-border rounded-xl bg-background">
                    <p className="text-sm font-bold mb-2">Método de pago guardado</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-xs font-bold text-blue-900">VISA</div>
                      <p className="font-mono text-sm">**** **** **** 4242</p>
                    </div>
                  </div>

                  <Button 
                    onClick={onWithdraw} 
                    disabled={isProcessing || balance === 0 || !withdrawAmount} 
                    className="w-full h-14 text-lg font-bold bg-secondary text-secondary-foreground box-shadow-neon-gold"
                  >
                    {isProcessing ? "PROCESANDO..." : "SOLICITAR RETIRO"}
                  </Button>
                </div>
              </div>
            )}

            {tab === 'history' && (
              <div className="animate-in fade-in duration-300">
                <h3 className="text-2xl font-display mb-6">Historial de Transacciones</h3>
                
                {transactions.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-2xl">
                    <Clock className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No tienes transacciones recientes.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {transactions.map(tx => (
                      <div key={tx.id} className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'deposit' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}>
                            {tx.type === 'deposit' ? <ArrowDownToLine className="w-5 h-5" /> : <ArrowUpFromLine className="w-5 h-5" />}
                          </div>
                          <div>
                            <p className="font-bold capitalize">{tx.type === 'deposit' ? 'Depósito' : 'Retiro'}</p>
                            <p className="text-xs text-muted-foreground">{format(new Date(tx.date), "dd/MM/yyyy HH:mm")}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-mono font-bold text-lg ${tx.type === 'deposit' ? 'text-primary' : 'text-foreground'}`}>
                            {tx.type === 'deposit' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                          </p>
                          <Badge className="bg-green-500/20 text-green-500 border-none uppercase text-[10px]">Completado</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
