import React from 'react';

const Radio: React.FC = () => {
  const stations = [
    {
      name: 'إذاعة عين صالح',
      description: 'البث المباشر لإذاعة عين صالح الجهوية',
      url: 'https://stream.radioalgerie.dz/InSalah',
      icon: '📻',
      color: 'bg-indigo-900'
    },
    {
      name: 'إذاعة القرآن الكريم',
      description: 'بث مباشر لإذاعة القرآن الكريم من الجزائر',
      url: 'https://radio-dzair.net/proxy/coran?mp=/stream',
      icon: '📖',
      color: 'bg-red-900'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-red-900">البث المباشر</h2>
        <p className="text-gray-500 font-medium">استمع إلى إذاعاتك المفضلة مباشرة</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {stations.map((station, idx) => (
          <section 
            key={idx} 
            className={`${station.color} rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden group transition-all hover:shadow-2xl`}
          >
            <div className="absolute -right-4 -top-4 text-8xl opacity-10 group-hover:scale-110 transition-transform duration-500">
              {station.icon}
            </div>
            
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl">
                  {station.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{station.name}</h3>
                  <p className="text-xs opacity-70">{station.description}</p>
                </div>
              </div>

              <div className="pt-4">
                <audio controls className="w-full h-12 filter invert opacity-90">
                  <source src={station.url} type="audio/mpeg" />
                  متصفحك لا يدعم تشغيل الصوت.
                </audio>
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="bg-red-50 p-6 rounded-3xl text-center border border-red-100">
        <p className="text-xs text-red-900 font-medium leading-relaxed">
          ملاحظة: قد يتأخر البث قليلاً حسب سرعة اتصال الإنترنت لديك.
        </p>
      </div>
    </div>
  );
};

export default Radio;
