import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'USD') {
  let convertedAmount = amount;
  
  if (currency === 'EUR') convertedAmount = amount * 0.92;
  if (currency === 'MXN') convertedAmount = amount * 17.5;
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(convertedAmount);
}
