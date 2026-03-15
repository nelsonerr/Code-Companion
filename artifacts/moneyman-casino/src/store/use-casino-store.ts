import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Transaction = {
  id: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  date: string;
  status: 'completed' | 'pending';
};

export type Currency = 'USD' | 'EUR' | 'MXN';

interface CasinoState {
  balance: number;
  currency: Currency;
  favorites: string[];
  ageVerified: boolean;
  transactions: Transaction[];
  
  // Actions
  setAgeVerified: (verified: boolean) => void;
  setCurrency: (currency: Currency) => void;
  deposit: (amount: number) => void;
  withdraw: (amount: number) => void;
  toggleFavorite: (gameId: string) => void;
  isFavorite: (gameId: string) => boolean;
}

export const useCasinoStore = create<CasinoState>()(
  persist(
    (set, get) => ({
      balance: 0,
      currency: 'USD',
      favorites: [],
      ageVerified: false,
      transactions: [],

      setAgeVerified: (verified) => set({ ageVerified: verified }),
      
      setCurrency: (currency) => set({ currency }),
      
      deposit: (amount) => set((state) => ({
        balance: state.balance + amount,
        transactions: [
          {
            id: Math.random().toString(36).substring(2, 9),
            type: 'deposit',
            amount,
            date: new Date().toISOString(),
            status: 'completed'
          },
          ...state.transactions
        ]
      })),
      
      withdraw: (amount) => set((state) => {
        if (state.balance < amount) return state; // Protection
        return {
          balance: state.balance - amount,
          transactions: [
            {
              id: Math.random().toString(36).substring(2, 9),
              type: 'withdraw',
              amount,
              date: new Date().toISOString(),
              status: 'completed'
            },
            ...state.transactions
          ]
        };
      }),

      toggleFavorite: (gameId) => set((state) => {
        const isFav = state.favorites.includes(gameId);
        return {
          favorites: isFav 
            ? state.favorites.filter(id => id !== gameId)
            : [...state.favorites, gameId]
        };
      }),

      isFavorite: (gameId) => get().favorites.includes(gameId),
    }),
    {
      name: 'moneyman-casino-storage',
    }
  )
);
