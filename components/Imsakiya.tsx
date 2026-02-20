
import React from 'react';

const imsakiyaData = [
  { day: 'الخميس', hijri: '1/9/1447', miladi: '19-02-2026', imsak: '5:57', iftar: '18:49', isha: '20:02' },
  { day: 'الجمعة', hijri: '2/9/1447', miladi: '20-02-2026', imsak: '5:56', iftar: '18:50', isha: '20:03' },
  { day: 'السبت', hijri: '3/9/1447', miladi: '21-02-2026', imsak: '5:56', iftar: '18:50', isha: '20:03' },
  { day: 'الأحد', hijri: '4/9/1447', miladi: '22-02-2026', imsak: '5:55', iftar: '18:51', isha: '20:04' },
  { day: 'الاثنين', hijri: '5/9/1447', miladi: '23-02-2026', imsak: '5:54', iftar: '18:51', isha: '20:05' },
  { day: 'الثلاثاء', hijri: '6/9/1447', miladi: '24-02-2026', imsak: '5:53', iftar: '18:52', isha: '20:05' },
  { day: 'الأربعاء', hijri: '7/9/1447', miladi: '25-02-2026', imsak: '5:52', iftar: '18:53', isha: '20:06' },
  { day: 'الخميس', hijri: '8/9/1447', miladi: '26-02-2026', imsak: '5:51', iftar: '18:53', isha: '20:06' },
  { day: 'الجمعة', hijri: '9/9/1447', miladi: '27-02-2026', imsak: '5:50', iftar: '18:54', isha: '20:07' },
  { day: 'السبت', hijri: '10/9/1447', miladi: '28-02-2026', imsak: '5:49', iftar: '18:55', isha: '20:07' },
  { day: 'الأحد', hijri: '11/9/1447', miladi: '01-03-2026', imsak: '5:49', iftar: '18:55', isha: '20:08' },
  { day: 'الاثنين', hijri: '12/9/1447', miladi: '02-03-2026', imsak: '5:48', iftar: '18:56', isha: '20:08' },
  { day: 'الثلاثاء', hijri: '13/9/1447', miladi: '03-03-2026', imsak: '5:47', iftar: '18:56', isha: '20:09' },
  { day: 'الأربعاء', hijri: '14/9/1447', miladi: '04-03-2026', imsak: '5:46', iftar: '18:57', isha: '20:10' },
  { day: 'الخميس', hijri: '15/9/1447', miladi: '05-03-2026', imsak: '5:45', iftar: '18:57', isha: '20:10' },
  { day: 'الجمعة', hijri: '16/9/1447', miladi: '06-03-2026', imsak: '5:44', iftar: '18:58', isha: '20:11' },
  { day: 'السبت', hijri: '17/9/1447', miladi: '07-03-2026', imsak: '5:43', iftar: '18:59', isha: '20:11' },
  { day: 'الأحد', hijri: '18/9/1447', miladi: '08-03-2026', imsak: '5:42', iftar: '18:59', isha: '20:12' },
  { day: 'الاثنين', hijri: '19/9/1447', miladi: '09-03-2026', imsak: '5:40', iftar: '19:00', isha: '20:12' },
  { day: 'الثلاثاء', hijri: '20/9/1447', miladi: '10-03-2026', imsak: '5:39', iftar: '19:00', isha: '20:13' },
  { day: 'الأربعاء', hijri: '21/9/1447', miladi: '11-03-2026', imsak: '5:38', iftar: '19:01', isha: '20:13' },
  { day: 'الخميس', hijri: '22/9/1447', miladi: '12-03-2026', imsak: '5:37', iftar: '19:01', isha: '20:14' },
  { day: 'الجمعة', hijri: '23/9/1447', miladi: '13-03-2026', imsak: '5:36', iftar: '19:02', isha: '20:15' },
  { day: 'السبت', hijri: '24/9/1447', miladi: '14-03-2026', imsak: '5:35', iftar: '19:03', isha: '20:15' },
  { day: 'الأحد', hijri: '25/9/1447', miladi: '15-03-2026', imsak: '5:34', iftar: '19:03', isha: '20:16' },
  { day: 'الاثنين', hijri: '26/9/1447', miladi: '16-03-2026', imsak: '5:33', iftar: '19:04', isha: '20:16' },
  { day: 'الثلاثاء', hijri: '27/9/1447', miladi: '17-03-2026', imsak: '5:32', iftar: '19:04', isha: '20:17' },
  { day: 'الأربعاء', hijri: '28/9/1447', miladi: '18-03-2026', imsak: '5:31', iftar: '19:05', isha: '20:17' },
  { day: 'الخميس', hijri: '29/9/1447', miladi: '19-03-2026', imsak: '5:30', iftar: '19:06', isha: '20:18' },
];

const Imsakiya: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      <div className="relative bg-red-900 rounded-[2.5rem] p-8 text-white overflow-hidden shadow-2xl">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-800 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-red-700 rounded-full blur-3xl opacity-30"></div>
        
        <div className="relative z-10 text-center space-y-3">
          <span className="text-4xl mb-2 block">🕌</span>
          <h2 className="text-3xl font-black tracking-tight">إمساكية رمضان</h2>
          <div className="flex flex-col gap-1 opacity-90">
            <p className="text-sm font-bold uppercase tracking-widest">١٤٤٧ هـ • ٢٠٢٦ م</p>
            <p className="text-xs font-medium bg-white/10 py-1 px-3 rounded-full inline-block self-center">ولاية عين صالح وما جاورها</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {imsakiyaData.map((row, idx) => (
          <div 
            key={idx} 
            className={`group relative bg-white rounded-3xl p-5 border transition-all duration-300 hover:shadow-xl hover:shadow-red-900/5 ${idx === 1 ? 'border-red-500 ring-2 ring-red-100 shadow-lg' : 'border-red-50'}`}
          >
            {idx === 1 && (
              <div className="absolute -top-3 right-6 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-md z-20">
                اليوم الحالي
              </div>
            )}
            
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black ${idx === 1 ? 'bg-red-600 text-white' : 'bg-red-50 text-red-800'}`}>
                  {idx + 1}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{row.day}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{row.miladi} • {row.hijri}</p>
                </div>
              </div>
              <div className="text-left">
                <span className="text-[10px] font-black text-red-300 uppercase tracking-tighter">رمضان كريم</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-red-50/50 rounded-2xl p-3 text-center border border-red-50/50 group-hover:bg-red-50 transition-colors">
                <p className="text-[9px] font-bold text-gray-400 mb-1">الإمساك</p>
                <p className="text-sm font-black text-red-800">{row.imsak}</p>
              </div>
              <div className="bg-green-50/50 rounded-2xl p-3 text-center border border-green-50/50 group-hover:bg-green-50 transition-colors">
                <p className="text-[9px] font-bold text-gray-400 mb-1">الإفطار</p>
                <p className="text-sm font-black text-green-700">{row.iftar}</p>
              </div>
              <div className="bg-indigo-50/50 rounded-2xl p-3 text-center border border-indigo-50/50 group-hover:bg-indigo-50 transition-colors">
                <p className="text-[9px] font-bold text-gray-400 mb-1">العشاء</p>
                <p className="text-sm font-black text-indigo-800">{row.isha}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-[2.5rem] text-center border border-red-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 text-4xl opacity-5">📖</div>
        <p className="text-sm text-red-900 font-bold leading-relaxed relative z-10 quran-font italic">
          "من صام رمضان إيماناً واحتساباً غفر له ما تقدم من ذنبه"
        </p>
        <p className="text-[10px] text-red-400 mt-2 font-bold">— حديث شريف</p>
      </div>
    </div>
  );
};

export default Imsakiya;
