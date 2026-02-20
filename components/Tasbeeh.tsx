
import React, { useState } from 'react';

const Tasbeeh: React.FC = () => {
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [goal] = useState(33);

  const handleTap = () => {
    if (count < goal) {
      setCount(prev => prev + 1);
    } else {
      setCount(1);
    }
    setTotalCount(prev => prev + 1);
    
    // Simple Haptic-like feedback visual
    const root = document.getElementById('tasbeeh-circle');
    if (root) {
      root.classList.add('scale-95');
      setTimeout(() => root.classList.remove('scale-95'), 100);
    }
  };

  const reset = () => {
    setCount(0);
    setTotalCount(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-12 animate-in zoom-in duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-red-900">المسبحة الإلكترونية</h2>
        <p className="text-gray-500">سبحان الله وبحمده، سبحان الله العظيم</p>
      </div>

      <div className="relative">
        {/* Progress Ring Background */}
        <div 
          id="tasbeeh-circle"
          onClick={handleTap}
          className="w-64 h-64 rounded-full bg-white border-[12px] border-red-50 shadow-2xl flex flex-col items-center justify-center cursor-pointer select-none transition-transform duration-75 active:shadow-inner overflow-hidden group"
        >
          {/* Progress fill */}
          <div 
            className="absolute bottom-0 left-0 right-0 bg-red-100/50 transition-all duration-300" 
            style={{ height: `${(count / goal) * 100}%` }}
          />
          
          <span className="text-7xl font-bold text-red-700 z-10">{count}</span>
          <span className="text-red-400 text-sm font-bold z-10">/{goal}</span>
        </div>
        
        <button 
          onClick={reset}
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full px-8">
        <div className="bg-red-50 p-4 rounded-2xl text-center">
          <p className="text-xs text-red-400 font-bold mb-1">المجموع الكلي</p>
          <p className="text-2xl font-bold text-red-800">{totalCount}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-2xl text-center">
          <p className="text-xs text-red-400 font-bold mb-1">أعلى إنجاز</p>
          <p className="text-2xl font-bold text-red-800">{Math.max(totalCount, 100)}</p>
        </div>
      </div>
      
      <p className="text-gray-400 text-sm italic">اضغط على الدائرة للبدء في التسبيح</p>
    </div>
  );
};

export default Tasbeeh;
