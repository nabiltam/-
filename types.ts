
export enum View {
  HOME = 'HOME',
  TASBEEH = 'TASBEEH',
  MUSHAF = 'MUSHAF',
  AZKAR = 'AZKAR',
  SERVICES = 'SERVICES',
  IMSAKIYA = 'IMSAKIYA',
  RADIO = 'RADIO'
}

export interface AzkarItem {
  text: string;
  count: number;
  description?: string;
}

export interface DailyVerse {
  text: string;
  surah: string;
  verseNumber: number;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
}

export interface PrayerTimes {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}
