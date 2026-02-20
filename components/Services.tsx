
import React, { useEffect, useState } from 'react';
import { fetchPrayerTimes, fetchHijriDate } from '../services/api';
import { findNearbyMosques } from '../services/geminiService';
import { View, PrayerTimes } from '../types';

interface ServicesProps {
  onViewChange: (view: View) => void;
}

const Services: React.FC<ServicesProps> = ({ onViewChange }) => {
  const [times, setTimes] = useState<PrayerTimes | null>(null);
  const [hijri, setHijri] = useState<any>(null);
  const [mosques, setMosques] = useState<{text: string, links: any[]}>({text: '', links: []});
  const [loadingMosques, setLoadingMosques] = useState(false);
  const [qibla, setQibla] = useState<number | null>(null);

  const IN_SALAH_COORDS = { lat: 27.1935, lng: 2.4822 };

  useEffect(() => {
    const loadData = async (lat: number, lng: number) => {
      const prayerData = await fetchPrayerTimes(lat, lng);
      setTimes(prayerData);
      const hijriData = await fetchHijriDate();
      setHijri(hijriData);
      
      // Calculate Qibla (Kaaba is at 21.4225, 39.8262)
      const kaabaLat = 21.4225 * Math.PI / 180;
      const kaabaLng = 39.8262 * Math.PI / 180;
      const myLat = lat * Math.PI / 180;
      const myLng = lng * Math.PI / 180;
      
      const y = Math.sin(kaabaLng - myLng);
      const x = Math.cos(myLat) * Math.tan(kaabaLat) - Math.sin(myLat) * Math.cos(kaabaLng - myLng);
      const qiblaAngle = Math.atan2(y, x) * 180 / Math.PI;
      setQibla((qiblaAngle + 360) % 360);
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => loadData(pos.coords.latitude, pos.coords.longitude),
      () => loadData(IN_SALAH_COORDS.lat, IN_SALAH_COORDS.lng)
    );
  }, []);

  const handleFindMosques = () => {
    setLoadingMosques(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const res = await findNearbyMosques(pos.coords.latitude, pos.coords.longitude);
        setMosques(res);
        setLoadingMosques(false);
      },
      async () => {
        const res = await findNearbyMosques(IN_SALAH_COORDS.lat, IN_SALAH_COORDS.lng);
        setMosques(res);
        setLoadingMosques(false);
      }
    );
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-2 gap-4">
         <section className="bg-white border border-red-50 p-6 rounded-3xl text-center shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10">🧭</div>
            <p className="font-bold text-red-900 mb-2">اتجاة القبلة</p>
            {qibla !== null ? (
              <div className="space-y-1">
                <p className="text-2xl font-black text-red-800">{Math.round(qibla)}°</p>
                <p className="text-[10px] text-gray-400">من الشمال</p>
              </div>
            ) : <div className="h-10 animate-pulse bg-gray-100 rounded-lg"></div>}
         </section>
         
         <section className="bg-white border border-red-50 p-6 rounded-3xl text-center shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10">📅</div>
            <p className="font-bold text-red-900 mb-2">التقويم الهجري</p>
            <div className="space-y-1">
              <p className="text-sm font-bold text-red-800">2 رمضان</p>
              <p className="text-[10px] text-gray-400">1447 هـ</p>
            </div>
         </section>
      </div>

      <section className="bg-red-800 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-lg font-bold">البحث عن مساجد</h3>
           <span className="text-2xl">🕌</span>
        </div>
        <p className="text-sm text-red-100 mb-6 leading-relaxed">استخدم الذكاء الاصطناعي للعثور على أقرب المساجد في عين صالح بدقة.</p>
        <button 
          onClick={handleFindMosques}
          disabled={loadingMosques}
          className="w-full bg-white text-red-800 py-3 rounded-2xl font-bold shadow-md hover:bg-red-50 transition-all disabled:opacity-50"
        >
          {loadingMosques ? 'جاري البحث...' : 'ابحث الآن'}
        </button>

        {mosques.text && (
          <div className="mt-6 bg-red-900/50 p-4 rounded-2xl text-sm space-y-4">
             <p className="whitespace-pre-wrap">{mosques.text}</p>
             {mosques.links.length > 0 && (
               <div className="flex flex-col gap-2">
                 {mosques.links.map((chunk, i) => chunk.maps && (
                   <a key={i} href={chunk.maps.uri} target="_blank" rel="noreferrer" className="text-red-200 underline block">
                     📍 {chunk.maps.title || 'رابط الموقع'}
                   </a>
                 ))}
               </div>
             )}
          </div>
        )}
      </section>

      <section className="bg-gradient-to-br from-amber-50 to-orange-100 border border-orange-200 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">✨</span>
          <h3 className="font-bold text-orange-900">أسماء الله الحسنى</h3>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['الرحمن', 'الرحيم', 'الملك', 'القدوس', 'السلام', 'المؤمن'].map(name => (
            <div key={name} className="bg-white/60 p-2 rounded-xl text-center text-xs font-bold text-orange-800 border border-orange-200/50">
              {name}
            </div>
          ))}
        </div>
        <button className="w-full mt-4 text-xs font-bold text-orange-700 hover:underline">عرض الكل ..</button>
      </section>

      <section className="bg-white border border-red-50 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-red-900">حاسبة الزكاة</h3>
          <span className="text-xl">💰</span>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-gray-400 block mb-1">المبلغ الإجمالي (دج)</label>
            <input 
              type="number" 
              placeholder="0.00"
              className="w-full bg-red-50 border-none rounded-xl p-3 text-red-800 font-bold focus:ring-2 focus:ring-red-200 outline-none"
              onChange={(e) => {
                const val = parseFloat(e.target.value) || 0;
                const zakat = val * 0.025;
                const resultEl = document.getElementById('zakat-result');
                if (resultEl) resultEl.innerText = zakat.toLocaleString() + ' دج';
              }}
            />
          </div>
          <div className="flex justify-between items-center bg-red-50 p-3 rounded-xl">
            <span className="text-xs font-bold text-red-900">مقدار الزكاة (2.5%):</span>
            <span id="zakat-result" className="text-sm font-black text-red-700">0 دج</span>
          </div>
        </div>
      </section>

      <section 
        onClick={() => onViewChange(View.RADIO)}
        className="bg-indigo-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden cursor-pointer group hover:scale-[1.02] transition-transform"
      >
        <div className="absolute -right-4 -top-4 text-6xl opacity-10 group-hover:scale-110 transition-transform">📻</div>
        <h3 className="text-lg font-bold mb-2">الراديو والبث المباشر</h3>
        <p className="text-xs text-indigo-200 mb-4">استمع إلى إذاعة عين صالح وإذاعة القرآن الكريم.</p>
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">فتح الراديو</span>
          <span className="text-xl">🎧</span>
        </div>
      </section>
    </div>
  );
};

export default Services;
