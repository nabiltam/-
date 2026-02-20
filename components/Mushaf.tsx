
import React, { useEffect, useState, useRef } from 'react';
import { fetchSurahs, fetchSurahWithAudio } from '../services/api';
import { Surah } from '../types';
import { ICONS } from '../constants';

const Mushaf: React.FC = () => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [playingAyah, setPlayingAyah] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetchSurahs().then(data => {
      setSurahs(data);
      setLoading(false);
    });
  }, []);

  const openSurah = async (num: number) => {
    setLoading(true);
    const content = await fetchSurahWithAudio(num);
    setSelectedSurah(content);
    setLoading(false);
  };

  const playAyah = (ayah: any) => {
    if (playingAyah?.number === ayah.number) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
      return;
    }

    setPlayingAyah(ayah);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.src = ayah.audio;
      audioRef.current.play();
    }
  };

  if (loading) return <div className="flex items-center justify-center h-[60vh] text-red-800 animate-pulse font-bold">جاري التحميل...</div>;

  if (selectedSurah) {
    return (
      <div className="space-y-6 animate-in zoom-in duration-300">
        <button onClick={() => setSelectedSurah(null)} className="text-red-700 font-bold">← العودة للفهرس</button>
        <div className="bg-red-50 p-6 rounded-3xl text-center">
          <h2 className="text-3xl font-bold text-red-900 quran-font mb-2">{selectedSurah.name}</h2>
          <p className="text-red-700">عدد الآيات: {selectedSurah.numberOfAyahs}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-red-50 leading-[3rem] text-2xl quran-font text-right">
          {selectedSurah.ayahs.map((ayah: any) => (
            <span 
              key={ayah.number} 
              className={`hover:bg-red-50 transition-colors p-1 rounded cursor-pointer ${playingAyah?.number === ayah.number ? 'bg-red-100' : ''}`}
              onClick={() => playAyah(ayah)}
            >
              {ayah.text} <span className="text-red-400 text-sm border border-red-200 rounded-full px-2 py-1 ml-2">{ayah.numberInSurah}</span>
            </span>
          ))}
        </div>

        {/* Global Audio Player */}
        <audio 
          ref={audioRef} 
          onEnded={() => {
            setIsPlaying(false);
            setPlayingAyah(null);
          }} 
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          hidden 
        />
        
        {playingAyah && (
          <div className="fixed bottom-20 left-4 right-4 bg-red-800 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between animate-in slide-in-from-bottom-4">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  if (audioRef.current?.paused) audioRef.current.play();
                  else audioRef.current?.pause();
                }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
              >
                {isPlaying ? <ICONS.Pause /> : <ICONS.Play />}
              </button>
              <div>
                <p className="text-xs font-bold opacity-80">جاري الاستماع</p>
                <p className="text-sm font-bold">{selectedSurah.name} - آية {playingAyah.numberInSurah}</p>
              </div>
            </div>
            <button onClick={() => {
              audioRef.current?.pause();
              setPlayingAyah(null);
              setIsPlaying(false);
            }} className="text-white/60 text-xl">✕</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-red-900">فهرس السور</h2>
      <div className="grid grid-cols-1 gap-3">
        {surahs.map(s => (
          <button 
            key={s.number}
            onClick={() => openSurah(s.number)}
            className="flex items-center justify-between p-4 bg-white border border-red-50 rounded-2xl hover:bg-red-50 transition-colors group shadow-sm"
          >
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 bg-red-100 text-red-800 rounded-full flex items-center justify-center font-bold text-sm">
                {s.number}
              </span>
              <div className="text-right">
                <p className="font-bold text-gray-800">{s.name}</p>
                <p className="text-[10px] text-gray-400">{s.englishName}</p>
              </div>
            </div>
            <span className="text-gray-300 group-hover:text-red-500 transition-colors">آيات: {s.numberOfAyahs}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Mushaf;
