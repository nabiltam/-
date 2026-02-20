
import { Surah, PrayerTimes } from '../types';

export const fetchSurahs = async (): Promise<Surah[]> => {
  const res = await fetch('https://api.alquran.cloud/v1/surah');
  const data = await res.json();
  return data.data;
};

export const fetchSurahContent = async (number: number) => {
  const res = await fetch(`https://api.alquran.cloud/v1/surah/${number}`);
  const data = await res.json();
  return data.data;
};

export const fetchSurahWithAudio = async (number: number) => {
  const res = await fetch(`https://api.alquran.cloud/v1/surah/${number}/ar.alafasy`);
  const data = await res.json();
  return data.data;
};

export const fetchPrayerTimes = async (lat: number, lng: number): Promise<PrayerTimes> => {
  const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=3`);
  const data = await res.json();
  return data.data.timings;
};

export const fetchHijriDate = async () => {
  const date = new Date();
  const res = await fetch(`https://api.aladhan.com/v1/gToH?date=${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`);
  const data = await res.json();
  return data.data.hijri;
};
