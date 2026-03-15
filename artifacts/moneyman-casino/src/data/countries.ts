export interface PaymentMethod {
  id: string;
  name: string;
  type: 'bank' | 'card' | 'wallet' | 'transfer';
  logo: string;
  minDeposit: number;
  maxDeposit: number;
  processingTime: string;
  currencies: string[];
}

export interface Country {
  code: string;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  methods: PaymentMethod[];
}

export const countries: Country[] = [
  {
    code: "US",
    name: "Estados Unidos",
    flag: "🇺🇸",
    currency: "USD",
    currencySymbol: "$",
    methods: [
      { id: "us-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "us-amex", name: "American Express", type: "card", logo: "💳", minDeposit: 20, maxDeposit: 5000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "us-ach", name: "ACH Transfer (Bank)", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1-3 días", currencies: ["USD"] },
      { id: "us-wire", name: "Wire Transfer", type: "transfer", logo: "🏦", minDeposit: 100, maxDeposit: 100000, processingTime: "1-2 días", currencies: ["USD"] },
      { id: "us-zelle", name: "Zelle", type: "wallet", logo: "📱", minDeposit: 10, maxDeposit: 5000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "us-venmo", name: "Venmo", type: "wallet", logo: "📱", minDeposit: 5, maxDeposit: 3000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "us-cashapp", name: "Cash App", type: "wallet", logo: "📱", minDeposit: 5, maxDeposit: 7500, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "us-discover", name: "Discover Card", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 5000, processingTime: "Instantáneo", currencies: ["USD"] },
    ]
  },
  {
    code: "MX",
    name: "México",
    flag: "🇲🇽",
    currency: "MXN",
    currencySymbol: "$",
    methods: [
      { id: "mx-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 150, maxDeposit: 150000, processingTime: "Instantáneo", currencies: ["MXN"] },
      { id: "mx-spei", name: "SPEI (CLABE)", type: "bank", logo: "🏦", minDeposit: 200, maxDeposit: 500000, processingTime: "Minutos", currencies: ["MXN"] },
      { id: "mx-bbva", name: "BBVA México", type: "bank", logo: "🏦", minDeposit: 200, maxDeposit: 200000, processingTime: "Minutos", currencies: ["MXN"] },
      { id: "mx-banamex", name: "Citibanamex", type: "bank", logo: "🏦", minDeposit: 200, maxDeposit: 200000, processingTime: "1 día", currencies: ["MXN"] },
      { id: "mx-santander", name: "Santander México", type: "bank", logo: "🏦", minDeposit: 200, maxDeposit: 200000, processingTime: "1 día", currencies: ["MXN"] },
      { id: "mx-oxxo", name: "OXXO Pay", type: "wallet", logo: "🏪", minDeposit: 50, maxDeposit: 10000, processingTime: "1-2 hrs", currencies: ["MXN"] },
      { id: "mx-amex", name: "American Express MX", type: "card", logo: "💳", minDeposit: 300, maxDeposit: 100000, processingTime: "Instantáneo", currencies: ["MXN"] },
      { id: "mx-hsbc", name: "HSBC México", type: "bank", logo: "🏦", minDeposit: 200, maxDeposit: 200000, processingTime: "1 día", currencies: ["MXN"] },
    ]
  },
  {
    code: "ES",
    name: "España",
    flag: "🇪🇸",
    currency: "EUR",
    currencySymbol: "€",
    methods: [
      { id: "es-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["EUR"] },
      { id: "es-santander", name: "Banco Santander", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["EUR"] },
      { id: "es-bbva", name: "BBVA España", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["EUR"] },
      { id: "es-caixa", name: "CaixaBank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["EUR"] },
      { id: "es-sabadell", name: "Banco Sabadell", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 30000, processingTime: "1 día", currencies: ["EUR"] },
      { id: "es-sepa", name: "Transferencia SEPA", type: "transfer", logo: "🏦", minDeposit: 50, maxDeposit: 100000, processingTime: "1-3 días", currencies: ["EUR"] },
      { id: "es-bizum", name: "Bizum", type: "wallet", logo: "📱", minDeposit: 1, maxDeposit: 500, processingTime: "Instantáneo", currencies: ["EUR"] },
      { id: "es-bankia", name: "Bankinter", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 30000, processingTime: "1 día", currencies: ["EUR"] },
    ]
  },
  {
    code: "CO",
    name: "Colombia",
    flag: "🇨🇴",
    currency: "COP",
    currencySymbol: "$",
    methods: [
      { id: "co-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 40000, maxDeposit: 10000000, processingTime: "Instantáneo", currencies: ["COP"] },
      { id: "co-bancolombia", name: "Bancolombia", type: "bank", logo: "🏦", minDeposit: 50000, maxDeposit: 20000000, processingTime: "Minutos", currencies: ["COP"] },
      { id: "co-nequi", name: "Nequi", type: "wallet", logo: "📱", minDeposit: 10000, maxDeposit: 3000000, processingTime: "Instantáneo", currencies: ["COP"] },
      { id: "co-daviplata", name: "Daviplata", type: "wallet", logo: "📱", minDeposit: 10000, maxDeposit: 3000000, processingTime: "Instantáneo", currencies: ["COP"] },
      { id: "co-davivienda", name: "Davivienda", type: "bank", logo: "🏦", minDeposit: 50000, maxDeposit: 10000000, processingTime: "1 día", currencies: ["COP"] },
      { id: "co-bbva", name: "BBVA Colombia", type: "bank", logo: "🏦", minDeposit: 50000, maxDeposit: 10000000, processingTime: "1 día", currencies: ["COP"] },
      { id: "co-bogota", name: "Banco de Bogotá", type: "bank", logo: "🏦", minDeposit: 50000, maxDeposit: 10000000, processingTime: "1 día", currencies: ["COP"] },
      { id: "co-pse", name: "PSE (Débito Directo)", type: "bank", logo: "🏦", minDeposit: 20000, maxDeposit: 5000000, processingTime: "Minutos", currencies: ["COP"] },
    ]
  },
  {
    code: "AR",
    name: "Argentina",
    flag: "🇦🇷",
    currency: "ARS",
    currencySymbol: "$",
    methods: [
      { id: "ar-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 5000, maxDeposit: 5000000, processingTime: "Instantáneo", currencies: ["ARS"] },
      { id: "ar-naranja", name: "Naranja X", type: "card", logo: "💳", minDeposit: 5000, maxDeposit: 2000000, processingTime: "Instantáneo", currencies: ["ARS"] },
      { id: "ar-mp", name: "Mercado Pago (Tarjeta)", type: "wallet", logo: "📱", minDeposit: 2000, maxDeposit: 1000000, processingTime: "Instantáneo", currencies: ["ARS"] },
      { id: "ar-galicia", name: "Banco Galicia", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 5000000, processingTime: "1 día", currencies: ["ARS"] },
      { id: "ar-nacion", name: "Banco Nación", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 5000000, processingTime: "1 día", currencies: ["ARS"] },
      { id: "ar-bbva", name: "BBVA Argentina", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 5000000, processingTime: "1 día", currencies: ["ARS"] },
      { id: "ar-icbc", name: "ICBC Argentina", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 5000000, processingTime: "1 día", currencies: ["ARS"] },
      { id: "ar-brubank", name: "Brubank", type: "wallet", logo: "📱", minDeposit: 2000, maxDeposit: 500000, processingTime: "Instantáneo", currencies: ["ARS"] },
    ]
  },
  {
    code: "BR",
    name: "Brasil",
    flag: "🇧🇷",
    currency: "BRL",
    currencySymbol: "R$",
    methods: [
      { id: "br-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 50, maxDeposit: 50000, processingTime: "Instantáneo", currencies: ["BRL"] },
      { id: "br-pix", name: "PIX", type: "transfer", logo: "⚡", minDeposit: 20, maxDeposit: 100000, processingTime: "Instantáneo", currencies: ["BRL"] },
      { id: "br-itau", name: "Itaú", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["BRL"] },
      { id: "br-bradesco", name: "Bradesco", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["BRL"] },
      { id: "br-caixa", name: "Caixa Econômica", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["BRL"] },
      { id: "br-nubank", name: "Nubank", type: "wallet", logo: "📱", minDeposit: 20, maxDeposit: 20000, processingTime: "Instantáneo", currencies: ["BRL"] },
      { id: "br-banco-brasil", name: "Banco do Brasil", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["BRL"] },
      { id: "br-santander", name: "Santander Brasil", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["BRL"] },
    ]
  },
  {
    code: "GB",
    name: "Reino Unido",
    flag: "🇬🇧",
    currency: "GBP",
    currencySymbol: "£",
    methods: [
      { id: "gb-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["GBP"] },
      { id: "gb-amex", name: "American Express UK", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 5000, processingTime: "Instantáneo", currencies: ["GBP"] },
      { id: "gb-barclays", name: "Barclays Bank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["GBP"] },
      { id: "gb-lloyds", name: "Lloyds Bank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["GBP"] },
      { id: "gb-hsbc", name: "HSBC UK", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["GBP"] },
      { id: "gb-monzo", name: "Monzo", type: "wallet", logo: "📱", minDeposit: 5, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["GBP"] },
      { id: "gb-revolut", name: "Revolut", type: "wallet", logo: "📱", minDeposit: 5, maxDeposit: 20000, processingTime: "Instantáneo", currencies: ["GBP"] },
      { id: "gb-natwest", name: "NatWest", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["GBP"] },
    ]
  },
  {
    code: "DE",
    name: "Alemania",
    flag: "🇩🇪",
    currency: "EUR",
    currencySymbol: "€",
    methods: [
      { id: "de-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["EUR"] },
      { id: "de-sepa", name: "SEPA Lastschrift", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 100000, processingTime: "1-3 días", currencies: ["EUR"] },
      { id: "de-sparkasse", name: "Sparkasse", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["EUR"] },
      { id: "de-deutsche", name: "Deutsche Bank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 100000, processingTime: "1 día", currencies: ["EUR"] },
      { id: "de-commerzbank", name: "Commerzbank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["EUR"] },
      { id: "de-n26", name: "N26", type: "wallet", logo: "📱", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["EUR"] },
      { id: "de-giropay", name: "Giropay", type: "bank", logo: "🏦", minDeposit: 10, maxDeposit: 50000, processingTime: "Instantáneo", currencies: ["EUR"] },
      { id: "de-postbank", name: "Postbank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1 día", currencies: ["EUR"] },
    ]
  },
  {
    code: "CL",
    name: "Chile",
    flag: "🇨🇱",
    currency: "CLP",
    currencySymbol: "$",
    methods: [
      { id: "cl-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 8000, maxDeposit: 5000000, processingTime: "Instantáneo", currencies: ["CLP"] },
      { id: "cl-banco-estado", name: "BancoEstado", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 10000000, processingTime: "1 día", currencies: ["CLP"] },
      { id: "cl-santander", name: "Santander Chile", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 10000000, processingTime: "1 día", currencies: ["CLP"] },
      { id: "cl-bci", name: "BCI", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 10000000, processingTime: "1 día", currencies: ["CLP"] },
      { id: "cl-scotiabank", name: "Scotiabank Chile", type: "bank", logo: "🏦", minDeposit: 10000, maxDeposit: 10000000, processingTime: "1 día", currencies: ["CLP"] },
      { id: "cl-mach", name: "MACH (BCI)", type: "wallet", logo: "📱", minDeposit: 5000, maxDeposit: 1000000, processingTime: "Instantáneo", currencies: ["CLP"] },
      { id: "cl-fpay", name: "Fintual / Ferpay", type: "wallet", logo: "📱", minDeposit: 5000, maxDeposit: 500000, processingTime: "Instantáneo", currencies: ["CLP"] },
      { id: "cl-webpay", name: "Webpay Plus", type: "transfer", logo: "🏦", minDeposit: 8000, maxDeposit: 5000000, processingTime: "Instantáneo", currencies: ["CLP"] },
    ]
  },
  {
    code: "PE",
    name: "Perú",
    flag: "🇵🇪",
    currency: "PEN",
    currencySymbol: "S/",
    methods: [
      { id: "pe-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 40, maxDeposit: 40000, processingTime: "Instantáneo", currencies: ["PEN"] },
      { id: "pe-bcp", name: "BCP (Banco de Crédito)", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["PEN"] },
      { id: "pe-interbank", name: "Interbank", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["PEN"] },
      { id: "pe-bbva", name: "BBVA Perú", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["PEN"] },
      { id: "pe-yape", name: "Yape", type: "wallet", logo: "📱", minDeposit: 10, maxDeposit: 2000, processingTime: "Instantáneo", currencies: ["PEN"] },
      { id: "pe-plin", name: "Plin", type: "wallet", logo: "📱", minDeposit: 10, maxDeposit: 2000, processingTime: "Instantáneo", currencies: ["PEN"] },
      { id: "pe-scotiabank", name: "Scotiabank Perú", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 50000, processingTime: "1 día", currencies: ["PEN"] },
      { id: "pe-banbif", name: "BanBif", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 30000, processingTime: "1 día", currencies: ["PEN"] },
    ]
  },
  {
    code: "CA",
    name: "Canadá",
    flag: "🇨🇦",
    currency: "CAD",
    currencySymbol: "C$",
    methods: [
      { id: "ca-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 15, maxDeposit: 15000, processingTime: "Instantáneo", currencies: ["CAD"] },
      { id: "ca-td", name: "TD Bank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["CAD"] },
      { id: "ca-rbc", name: "RBC (Royal Bank)", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["CAD"] },
      { id: "ca-bmo", name: "BMO Bank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["CAD"] },
      { id: "ca-scotiabank", name: "Scotiabank Canadá", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["CAD"] },
      { id: "ca-cibc", name: "CIBC", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["CAD"] },
      { id: "ca-interac", name: "Interac e-Transfer", type: "transfer", logo: "⚡", minDeposit: 20, maxDeposit: 25000, processingTime: "Minutos", currencies: ["CAD"] },
      { id: "ca-amex", name: "American Express CA", type: "card", logo: "💳", minDeposit: 20, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["CAD"] },
    ]
  },
  {
    code: "AU",
    name: "Australia",
    flag: "🇦🇺",
    currency: "AUD",
    currencySymbol: "A$",
    methods: [
      { id: "au-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 15, maxDeposit: 15000, processingTime: "Instantáneo", currencies: ["AUD"] },
      { id: "au-commonwealth", name: "Commonwealth Bank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["AUD"] },
      { id: "au-anz", name: "ANZ Bank", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["AUD"] },
      { id: "au-westpac", name: "Westpac", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["AUD"] },
      { id: "au-nab", name: "NAB (National Bank)", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 50000, processingTime: "1-2 días", currencies: ["AUD"] },
      { id: "au-macquarie", name: "Macquarie Bank", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 100000, processingTime: "1-2 días", currencies: ["AUD"] },
      { id: "au-payid", name: "PayID", type: "transfer", logo: "⚡", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["AUD"] },
      { id: "au-amex", name: "American Express AU", type: "card", logo: "💳", minDeposit: 20, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["AUD"] },
    ]
  },
  {
    code: "VE",
    name: "Venezuela",
    flag: "🇻🇪",
    currency: "USD",
    currencySymbol: "$",
    methods: [
      { id: "ve-visa", name: "Visa Internacional", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 5000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "ve-zelle", name: "Zelle (USD)", type: "wallet", logo: "📱", minDeposit: 10, maxDeposit: 5000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "ve-binance", name: "Binance Pay", type: "wallet", logo: "📱", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "ve-provincial", name: "Banco Provincial", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 5000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ve-bancamiga", name: "Bancamiga", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 5000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ve-banesco", name: "Banesco", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 5000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ve-venezuela", name: "Banco de Venezuela", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 5000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ve-mercantil", name: "Banco Mercantil", type: "bank", logo: "🏦", minDeposit: 50, maxDeposit: 5000, processingTime: "1 día", currencies: ["USD"] },
    ]
  },
  {
    code: "EC",
    name: "Ecuador",
    flag: "🇪🇨",
    currency: "USD",
    currencySymbol: "$",
    methods: [
      { id: "ec-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 10, maxDeposit: 10000, processingTime: "Instantáneo", currencies: ["USD"] },
      { id: "ec-pichincha", name: "Banco Pichincha", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 20000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ec-guayaquil", name: "Banco Guayaquil", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 20000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ec-produbanco", name: "Produbanco", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 20000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ec-pacifico", name: "Banco del Pacífico", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 20000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ec-internacional", name: "Banco Internacional", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 20000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ec-austro", name: "Banco del Austro", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 20000, processingTime: "1 día", currencies: ["USD"] },
      { id: "ec-bolivariano", name: "Banco Bolivariano", type: "bank", logo: "🏦", minDeposit: 20, maxDeposit: 20000, processingTime: "1 día", currencies: ["USD"] },
    ]
  },
  {
    code: "GT",
    name: "Guatemala",
    flag: "🇬🇹",
    currency: "GTQ",
    currencySymbol: "Q",
    methods: [
      { id: "gt-visa", name: "Visa / Mastercard", type: "card", logo: "💳", minDeposit: 80, maxDeposit: 80000, processingTime: "Instantáneo", currencies: ["GTQ"] },
      { id: "gt-banrural", name: "Banrural", type: "bank", logo: "🏦", minDeposit: 100, maxDeposit: 100000, processingTime: "1 día", currencies: ["GTQ"] },
      { id: "gt-industrial", name: "Banco Industrial", type: "bank", logo: "🏦", minDeposit: 100, maxDeposit: 100000, processingTime: "1 día", currencies: ["GTQ"] },
      { id: "gt-gyt", name: "G&T Continental", type: "bank", logo: "🏦", minDeposit: 100, maxDeposit: 100000, processingTime: "1 día", currencies: ["GTQ"] },
      { id: "gt-occidente", name: "Banco de Occidente", type: "bank", logo: "🏦", minDeposit: 100, maxDeposit: 100000, processingTime: "1 día", currencies: ["GTQ"] },
      { id: "gt-agromercantil", name: "Agromercantil", type: "bank", logo: "🏦", minDeposit: 100, maxDeposit: 100000, processingTime: "1 día", currencies: ["GTQ"] },
      { id: "gt-promerica", name: "Promerica", type: "bank", logo: "🏦", minDeposit: 100, maxDeposit: 80000, processingTime: "1 día", currencies: ["GTQ"] },
      { id: "gt-bantrab", name: "Bantrab", type: "bank", logo: "🏦", minDeposit: 100, maxDeposit: 80000, processingTime: "1 día", currencies: ["GTQ"] },
    ]
  },
];
