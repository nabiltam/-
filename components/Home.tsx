
import React, { useEffect, useState } from 'react';
import { ICONS } from '../constants';
import { View, DailyVerse, PrayerTimes } from '../types';
import { getDailySpiritualAdvice } from '../services/geminiService';
import { fetchPrayerTimes } from '../services/api';

interface HomeProps {
  onViewChange: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ onViewChange }) => {
  const [verse, setVerse] = useState<DailyVerse | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{name: string, time: string} | null>(null);

  useEffect(() => {
    getDailySpiritualAdvice().then(setVerse);
    
    const loadPrayer = async () => {
      const lat = 27.1935;
      const lng = 2.4822;
      const times = await fetchPrayerTimes(lat, lng);
      
      const now = new Date();
      const currentTime = now.getHours() * 60 + now.getMinutes();
      
      const prayerList = [
        { name: 'الفجر', time: times.Fajr },
        { name: 'الظهر', time: times.Dhuhr },
        { name: 'العصر', time: times.Asr },
        { name: 'المغرب', time: times.Maghrib },
        { name: 'العشاء', time: times.Isha },
      ];
      
      let next = prayerList.find(p => {
        const [h, m] = p.time.split(':').map(Number);
        return (h * 60 + m) > currentTime;
      });
      
      if (!next) next = prayerList[0]; // Next day Fajr
      setNextPrayer(next);
    };
    
    loadPrayer();
  }, []);

  const dailyApps = [
    { title: 'المسبحة', icon: '📿', action: () => onViewChange(View.TASBEEH), color: 'bg-red-50' },
    { title: 'أذكار الصباح', icon: '☀️', action: () => onViewChange(View.AZKAR), color: 'bg-amber-50' },
    { title: 'أذكار المساء', icon: '🌙', action: () => onViewChange(View.AZKAR), color: 'bg-indigo-50' },
    { title: 'الراديو', icon: '📻', action: () => onViewChange(View.RADIO), color: 'bg-blue-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Ramadan Status */}
      <div className="bg-gradient-to-r from-red-800 to-red-600 rounded-3xl p-4 text-white flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🌙</span>
          <div>
            <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">رمضان كريم</p>
            <p className="text-lg font-black">يوم الجمعة - اليوم الثاني من رمضان</p>
          </div>
        </div>
        <div className="text-left">
          <p className="text-[10px] font-bold opacity-80">١٤٤٧ هـ</p>
          <p className="text-xs font-bold">عين صالح</p>
        </div>
      </div>

      {/* Next Prayer Card */}
      {nextPrayer && (
        <div className="bg-white rounded-3xl p-4 border border-red-50 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-700">
              <span className="text-xl">🕌</span>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold">الصلاة القادمة</p>
              <p className="text-sm font-bold text-red-900">{nextPrayer.name}</p>
            </div>
          </div>
          <div className="text-left">
            <p className="text-xl font-black text-red-800">{nextPrayer.time}</p>
          </div>
        </div>
      )}

      {/* Top Section */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-red-900">تطبيقاتك اليومية</h2>
      </div>

      {/* Grid of Apps */}
      <div className="grid grid-cols-4 gap-4">
        {dailyApps.map((app, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2 group">
            <button 
              onClick={app.action}
              className={`${app.color} w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-sm border border-white group-active:scale-95 transition-all`}
            >
              {app.icon}
            </button>
            <span className="text-[11px] font-bold text-gray-600 text-center leading-tight">
              {app.title}
            </span>
          </div>
        ))}
      </div>

      {/* Quran Card */}
      <div 
        onClick={() => onViewChange(View.MUSHAF)}
        className="bg-white rounded-3xl p-5 shadow-xl shadow-red-900/5 border border-red-50 flex items-center justify-between group cursor-pointer hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-500"
      >
        <div className="space-y-2">
          <p className="text-red-800 font-bold text-lg">متابعة القراءة من حيث توقفت</p>
          <p className="text-gray-400 text-sm">الفاتحة - الصفحة ١</p>
          <div className="w-48 h-2 bg-red-100 rounded-full overflow-hidden">
             <div className="w-1/3 h-full bg-red-600 rounded-full"></div>
          </div>
        </div>
        <div className="relative">
          <ICONS.QuranIcon />
          <div className="absolute inset-0 bg-red-500/10 blur-xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-700"></div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-red-900">الأنشطة الأخيرة</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <div 
            onClick={() => onViewChange(View.AZKAR)}
            className="bg-red-50 min-w-[140px] p-4 rounded-2xl flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-transform"
          >
             <span className="text-2xl">🌙</span>
             <span className="text-sm font-bold text-red-800">أذكار المساء</span>
          </div>
          <div 
            onClick={() => onViewChange(View.TASBEEH)}
            className="bg-gray-100 min-w-[140px] p-4 rounded-2xl flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-transform"
          >
             <span className="text-2xl">📿</span>
             <span className="text-sm font-bold text-gray-700">المسبحة</span>
          </div>
          <div 
            onClick={() => onViewChange(View.MUSHAF)}
            className="bg-green-50 min-w-[140px] p-4 rounded-2xl flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-transform"
          >
             <span className="text-2xl">📖</span>
             <span className="text-sm font-bold text-green-800">الفاتحة - الصفحة ١</span>
          </div>
        </div>
      </div>

      {/* AI Daily Verse */}
      {verse && (
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <ICONS.Mushaf />
          </div>
          <div className="relative z-10 space-y-4">
            <p className="quran-font text-2xl leading-relaxed text-center">
              "{verse.text}"
            </p>
            <div className="flex justify-between items-center border-t border-white/20 pt-3">
              <span className="text-xs font-light">آية اليوم</span>
              <span className="text-sm font-bold">{verse.surah} - {verse.verseNumber}</span>
            </div>
          </div>
        </div>
      )}

      {/* Encouragement Banner */}
      <div className="relative bg-red-100/50 rounded-3xl p-8 overflow-hidden text-center">
        <div className="absolute -top-4 -right-4 text-6xl opacity-20 rotate-12">☀️</div>
        <div className="absolute -bottom-4 -left-4 text-6xl opacity-20 -rotate-12">☀️</div>
        <p className="text-red-900 font-bold text-xl relative z-10">شجع أحبابك على ..</p>
        <button className="mt-4 bg-red-600 text-white px-8 py-2 rounded-full font-bold shadow-md hover:bg-red-700 transition-colors">مشاركة الخير</button>
      </div>
    </div>
  );
};

export default Home;
