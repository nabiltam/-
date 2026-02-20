
import React, { useState } from 'react';
import { AzkarItem } from '../types';

const AZKAR_DATA: Record<string, AzkarItem[]> = {
  "أذكار الصباح": [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ", count: 1, description: "مرة واحدة" },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", count: 3, description: "ثلاث مرات" },
    { text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَهُ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ", count: 1 },
    { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", count: 1 }
  ],
  "أذكار المساء": [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ", count: 1 },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ", count: 1 },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", count: 3 },
    { text: "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", count: 3 }
  ],
  "أذكار بعد الصلاة": [
    { text: "أستغفر الله", count: 3 },
    { text: "اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام", count: 1 },
    { text: "سبحان الله", count: 33 },
    { text: "الحمد لله", count: 33 },
    { text: "الله أكبر", count: 33 }
  ],
  "أذكار النوم": [
    { text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ", count: 1 },
    { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ", count: 3 }
  ]
};

const Azkar: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<number, number>>({});

  const handleZikrClick = (idx: number, max: number) => {
    const current = counts[idx] || 0;
    if (current < max) {
      setCounts({ ...counts, [idx]: current + 1 });
      // Simple visual feedback
      if (window.navigator.vibrate) window.navigator.vibrate(50);
    }
  };

  if (selectedCategory) {
    return (
      <div className="space-y-6 animate-in slide-in-from-left-4 duration-300">
        <button onClick={() => {setSelectedCategory(null); setCounts({});}} className="text-red-700 font-bold flex items-center gap-2">
          <span>←</span> عودة للأقسام
        </button>
        <h2 className="text-2xl font-bold text-red-900">{selectedCategory}</h2>
        <div className="space-y-4">
          {AZKAR_DATA[selectedCategory].map((item, idx) => (
            <div 
              key={idx}
              onClick={() => handleZikrClick(idx, item.count)}
              className="bg-white p-6 rounded-3xl border border-red-50 shadow-sm active:bg-red-50 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 text-[10px] font-bold text-red-300">
                {counts[idx] || 0} / {item.count}
              </div>
              <p className="text-xl text-red-800 leading-loose text-center quran-font">
                {item.text}
              </p>
              {item.description && <p className="text-center text-gray-400 text-xs mt-2">{item.description}</p>}
              <div className="mt-4 w-full h-1 bg-gray-100 rounded-full">
                <div 
                  className="h-full bg-red-600 transition-all duration-300" 
                  style={{ width: `${((counts[idx] || 0) / item.count) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-red-900">حصن المسلم</h2>
      <div className="grid grid-cols-1 gap-4">
        {Object.keys(AZKAR_DATA).map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="bg-red-50 p-8 rounded-3xl text-red-900 font-bold text-xl hover:bg-red-100 transition-colors shadow-sm flex justify-between items-center"
          >
            <span>{cat}</span>
            <span className="bg-white/50 w-8 h-8 rounded-full flex items-center justify-center text-sm">→</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Azkar;
