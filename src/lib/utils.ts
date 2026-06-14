import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function extractTikTokId(url: string): string | null {
  const match = url.match(/video\/(\d+)/);
  if (match) return match[1];
  return null;
}
