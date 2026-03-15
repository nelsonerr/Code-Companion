import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet, ArrowDownToLine, ArrowUpFromLine, Clock,
  CreditCard as CreditCardIcon, XCircle, Loader2, Globe, ChevronDown, CheckCircle2
} from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { countries, type Country, type PaymentMethod } from "@/data/countries";

const depositSchema = z.object({
  amount: z.coerce.number().min(10, "Mínimo $10").max(50000, "Máximo $50,000"),
  cardNumber: z.string().regex(/^\d{16}$/, "Debe tener 16 dígitos"),
  cardName: z.string().min(3, "Nombre requerido"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato MM/AA"),
  cvv: z.string().regex(/^\d{3,4}$/, "CVV inválido"),
  terms: z.literal(true, { errorMap: () => ({ message: "Debes aceptar los términos" }) })
});

function formatCardNumber(val: string) {
  return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}

function detectCardBrand(num: string): { brand: string; logo: string } | null {
  const clean = num.replace(/\s/g, "");
  if (/^4/.test(clean)) return { brand: "Visa", logo: "VISA" };
  if (/^5[1-5]|^2[2-7]/.test(clean)) return { brand: "Mastercard", logo: "MC" };
  if (/^3[47]/.test(clean)) return { brand: "Amex", logo: "AMEX" };
  if (/^6/.test(clean)) return { brand: "Discover", logo: "DISC" };
  return null;
}

export default function Cashier() {
  const { user, loginWithGoogle } = useAuth();
  const { balance, currency, withdraw, transactions } = useCasinoStore();
  const { toast } = useToast();
  const [tab, setTab] = useState<'deposit' | 'withdraw' | 'history'>('deposit');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDeclined, setCardDeclined] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState<string>("");
  const [withdrawProcessing, setWithdrawProcessing] = useState(false);
  const [displayCardNum, setDisplayCardNum] = useState("");

  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [countryOpen, setCountryOpen] = useState(false);
  const [withdrawCountry, setWithdrawCountry] = useState<Country>(countries[0]);
  const [withdrawMethod, setWithdrawMethod] = useState<PaymentMethod | null>(null);
  const [withdrawCountryOpen, setWithdrawCountryOpen] = useState(false);

  const depositForm = useForm<z.infer<typeof depositSchema>>({
    resolver: zodResolver(depositSchema),
    defaultValues: { amount: 100, cardNumber: "", cardName: "", expiry: "", cvv: "", terms: undefined }
  });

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
    setCardDeclined(false);
    await new Promise(r => setTimeout(r, 2800));
    setIsProcessing(false);
    setCardDeclined(true);
    toast({
      title: "❌ Tarjeta Rechazada",
      description: "Su tarjeta ha sido rechazada. Por favor verifique los datos o use otro método de pago.",
      variant: "destructive"
    });
  };

  const onWithdraw = async () => {
    if (!withdrawMethod) {
      toast({ title: "Seleccione método", description: "Debe seleccionar un método de retiro.", variant: "destructive" });
      return;
    }
    const amount = Number(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({ title: "Error", description: "Cantidad inválida", variant: "destructive" });
      return;
    }
    if (amount > balance) {
      toast({ title: "Saldo insuficiente", description: "No tienes suficiente saldo para este retiro.", variant: "destructive" });
      return;
    }
    setWithdrawProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    withdraw(amount);
    setWithdrawProcessing(false);
    setWithdrawAmount("");
    toast({
      title: "✅ Retiro en Proceso",
      description: `Retiro de ${formatCurrency(amount, currency)} solicitado vía ${withdrawMethod.name}. Tiempo estimado: ${withdrawMethod.processingTime}.`,
    });
  };

  const isCardMethod = selectedMethod?.type === 'card';

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* User/Balance header */}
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

            {/* ===== DEPOSIT TAB ===== */}
            {tab === 'deposit' && (
              <div className="max-w-lg animate-in fade-in duration-300">
                <h3 className="text-2xl font-display mb-6">Realizar Depósito</h3>

                {/* COUNTRY SELECTOR */}
                <div className="mb-6">
                  <label className="text-sm font-bold mb-2 block flex items-center gap-2">
                    <Globe className="w-4 h-4 text-primary" /> Selecciona tu País
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setCountryOpen(!countryOpen)}
                      className="w-full flex items-center justify-between bg-background border border-border rounded-xl px-4 py-3 hover:border-primary/50 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-2xl">{selectedCountry.flag}</span>
                        <span className="font-semibold">{selectedCountry.name}</span>
                        <span className="text-muted-foreground text-sm">({selectedCountry.currency})</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${countryOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {countryOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="absolute top-full mt-1 w-full bg-card border border-border rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto"
                        >
                          {countries.map(c => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => { setSelectedCountry(c); setSelectedMethod(null); setCountryOpen(false); setCardDeclined(false); }}
                              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary/10 text-left transition-colors"
                            >
                              <span className="text-xl">{c.flag}</span>
                              <span className="font-semibold">{c.name}</span>
                              <span className="text-muted-foreground text-xs ml-auto">{c.currency}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* PAYMENT METHODS */}
                <div className="mb-6">
                  <label className="text-sm font-bold mb-3 block">Método de Pago — {selectedCountry.name}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCountry.methods.map(m => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => { setSelectedMethod(m); setCardDeclined(false); }}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                          selectedMethod?.id === m.id
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border bg-background hover:border-primary/40'
                        }`}
                      >
                        <span className="text-xl">{m.logo}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">{m.name}</p>
                          <p className="text-xs text-muted-foreground">{m.processingTime}</p>
                        </div>
                        {selectedMethod?.id === m.id && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CARD FORM — only show if card method selected */}
                {selectedMethod && (
                  <AnimatePresence mode="wait">
                    <motion.div key={selectedMethod.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>

                      {/* Card declined error */}
                      {cardDeclined && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mb-6 bg-destructive/10 border border-destructive/40 rounded-xl p-4 flex items-start gap-3"
                        >
                          <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                          <div>
                            <p className="font-bold text-destructive">Tarjeta Rechazada</p>
                            <p className="text-sm text-destructive/80 mt-1">La transacción fue declinada por el banco emisor. Posibles causas: saldo insuficiente, límite excedido o restricciones de seguridad. Intente con otra tarjeta o método de pago.</p>
                          </div>
                        </motion.div>
                      )}

                      <Form {...depositForm}>
                        <form onSubmit={depositForm.handleSubmit(onDeposit)} className="space-y-5">
                          <FormField
                            control={depositForm.control}
                            name="amount"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Monto ({selectedCountry.currency})</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-lg">{selectedCountry.currencySymbol}</span>
                                    <Input type="number" {...field} className="pl-8 text-lg font-mono h-14 bg-background" />
                                  </div>
                                </FormControl>
                                <p className="text-xs text-muted-foreground">Mín: {selectedCountry.currencySymbol}{selectedMethod.minDeposit.toLocaleString()} · Máx: {selectedCountry.currencySymbol}{selectedMethod.maxDeposit.toLocaleString()}</p>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          {isCardMethod ? (
                            <>
                              <FormField
                                control={depositForm.control}
                                name="cardNumber"
                                render={({ field }) => {
                                  const brand = detectCardBrand(displayCardNum);
                                  return (
                                    <FormItem>
                                      <FormLabel>Número de Tarjeta</FormLabel>
                                      <FormControl>
                                        <div className="relative">
                                          <CreditCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                          <Input
                                            placeholder="0000 0000 0000 0000"
                                            value={displayCardNum}
                                            onChange={e => {
                                              const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
                                              setDisplayCardNum(formatCardNumber(e.target.value));
                                              field.onChange(raw);
                                            }}
                                            className="pl-10 font-mono bg-background pr-16"
                                            maxLength={19}
                                          />
                                          {brand && (
                                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold bg-white text-blue-900 px-2 py-0.5 rounded">
                                              {brand.logo}
                                            </span>
                                          )}
                                        </div>
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  );
                                }}
                              />
                              <FormField
                                control={depositForm.control}
                                name="cardName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Nombre en Tarjeta</FormLabel>
                                    <FormControl>
                                      <Input placeholder="NOMBRE APELLIDO" className="uppercase bg-background" {...field} onChange={e => field.onChange(e.target.value.toUpperCase())} />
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
                                        <Input
                                          placeholder="MM/AA"
                                          maxLength={5}
                                          className="font-mono bg-background"
                                          {...field}
                                          onChange={e => {
                                            let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                                            if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
                                            field.onChange(v);
                                          }}
                                        />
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
                                        <Input placeholder="•••" maxLength={4} type="password" className="font-mono bg-background" {...field} />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                              </div>
                            </>
                          ) : (
                            <div className="bg-background border border-border rounded-xl p-4 text-center">
                              <p className="text-2xl mb-2">{selectedMethod.logo}</p>
                              <p className="font-bold">{selectedMethod.name}</p>
                              <p className="text-sm text-muted-foreground mt-1">Tiempo de procesamiento: {selectedMethod.processingTime}</p>
                              <p className="text-xs text-primary mt-2">Al confirmar recibirás instrucciones de pago.</p>
                            </div>
                          )}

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
                                    Acepto los Términos y Condiciones y la Política de Privacidad de MoneyMan Casino.
                                  </FormLabel>
                                  <FormMessage />
                                </div>
                              </FormItem>
                            )}
                          />

                          <Button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full h-14 text-lg font-bold bg-primary text-primary-foreground box-shadow-neon"
                          >
                            {isProcessing ? (
                              <span className="flex items-center gap-3">
                                <Loader2 className="w-5 h-5 animate-spin" />
                                PROCESANDO PAGO...
                              </span>
                            ) : "CONFIRMAR DEPÓSITO"}
                          </Button>
                        </form>
                      </Form>
                    </motion.div>
                  </AnimatePresence>
                )}

                {!selectedMethod && (
                  <div className="text-center py-8 text-muted-foreground border border-dashed border-border rounded-2xl">
                    <CreditCardIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p>Selecciona un método de pago para continuar.</p>
                  </div>
                )}
              </div>
            )}

            {/* ===== WITHDRAW TAB ===== */}
            {tab === 'withdraw' && (
              <div className="max-w-lg animate-in fade-in duration-300">
                <h3 className="text-2xl font-display mb-6">Solicitar Retiro</h3>

                <div className="bg-background border border-border p-6 rounded-2xl mb-6 text-center">
                  <p className="text-muted-foreground text-sm uppercase mb-1">Disponible para retiro</p>
                  <p className="text-3xl font-mono text-secondary font-bold">{formatCurrency(balance, currency)}</p>
                </div>

                {/* COUNTRY SELECTOR FOR WITHDRAW */}
                <div className="mb-5">
                  <label className="text-sm font-bold mb-2 block flex items-center gap-2">
                    <Globe className="w-4 h-4 text-secondary" /> País de Destino
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setWithdrawCountryOpen(!withdrawCountryOpen)}
                      className="w-full flex items-center justify-between bg-background border border-border rounded-xl px-4 py-3 hover:border-secondary/50 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-2xl">{withdrawCountry.flag}</span>
                        <span className="font-semibold">{withdrawCountry.name}</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${withdrawCountryOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {withdrawCountryOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="absolute top-full mt-1 w-full bg-card border border-border rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto"
                        >
                          {countries.map(c => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => { setWithdrawCountry(c); setWithdrawMethod(null); setWithdrawCountryOpen(false); }}
                              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/10 text-left transition-colors"
                            >
                              <span className="text-xl">{c.flag}</span>
                              <span className="font-semibold">{c.name}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* WITHDRAW METHODS */}
                <div className="mb-5">
                  <label className="text-sm font-bold mb-3 block">Banco / Método de Retiro</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {withdrawCountry.methods.map(m => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setWithdrawMethod(m)}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                          withdrawMethod?.id === m.id
                            ? 'border-secondary bg-secondary/10 text-secondary'
                            : 'border-border bg-background hover:border-secondary/40'
                        }`}
                      >
                        <span className="text-xl">{m.logo}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">{m.name}</p>
                          <p className="text-xs text-muted-foreground">{m.processingTime}</p>
                        </div>
                        {withdrawMethod?.id === m.id && <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AMOUNT */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Monto a retirar</label>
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
                        <Button key={pct} type="button" variant="outline" size="sm" onClick={() => setWithdrawAmount((balance * (pct / 100)).toFixed(2))} className="flex-1 text-xs">
                          {pct}%
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={onWithdraw}
                  disabled={withdrawProcessing || balance === 0 || !withdrawAmount || !withdrawMethod}
                  className="w-full h-14 text-lg font-bold bg-secondary text-secondary-foreground"
                >
                  {withdrawProcessing ? (
                    <span className="flex items-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin" /> PROCESANDO...
                    </span>
                  ) : "SOLICITAR RETIRO"}
                </Button>
                {!withdrawMethod && <p className="text-xs text-muted-foreground text-center mt-2">Selecciona un método de retiro para continuar.</p>}
              </div>
            )}

            {/* ===== HISTORY TAB ===== */}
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
