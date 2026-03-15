export type GameCategory = 'slots' | 'ruleta' | 'blackjack' | 'crash' | 'en-vivo';

export interface Game {
  id: string;
  name: string;
  category: GameCategory;
  provider: string;
  rtp: number;
  volatility: 'Baja' | 'Media' | 'Alta';
  isNew: boolean;
  isHot: boolean;
  isJackpot: boolean;
  minBet: number;
  description: string;
  tags: string[];
  image: string;
}

export const games: Game[] = [
  {
    id: "g1",
    name: "Neon Wealth",
    category: "slots",
    provider: "MoneyMan Originals",
    rtp: 97.2,
    volatility: "Alta",
    isNew: true,
    isHot: true,
    isJackpot: true,
    minBet: 0.25,
    description: "Sumérgete en el mundo neón del dinero. Símbolos de riqueza brillante y multiplicadores explosivos hasta 10,000x te esperan en este slot exclusivo.",
    tags: ["Exclusivo", "Jackpot", "Neon"],
    image: "/images/neon-wealth.jpg"
  },
  {
    id: "g2",
    name: "Live Baccarat",
    category: "en-vivo",
    provider: "Evolution Gaming",
    rtp: 98.94,
    volatility: "Baja",
    isNew: false,
    isHot: true,
    isJackpot: false,
    minBet: 1.00,
    description: "El baccarat en vivo más elegante de la industria. Dealers profesionales en tiempo real, múltiples cámaras y apuestas laterales exclusivas.",
    tags: ["En Vivo", "VIP", "Mesa"],
    image: "/images/live-baccarat.jpg"
  },
  {
    id: "g3",
    name: "Lightning Roulette",
    category: "ruleta",
    provider: "Evolution Gaming",
    rtp: 97.3,
    volatility: "Alta",
    isNew: false,
    isHot: true,
    isJackpot: false,
    minBet: 0.20,
    description: "Ruleta europea con rayos de multiplicadores aleatorios de hasta 500x en cada ronda. La experiencia de ruleta más emocionante del mercado.",
    tags: ["En Vivo", "Multiplicadores", "Relámpago"],
    image: "/images/lightning-roulette.jpg"
  }
];
