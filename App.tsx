
import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import Tasbeeh from './components/Tasbeeh';
import Azkar from './components/Azkar';
import Mushaf from './components/Mushaf';
import Services from './components/Services';
import Imsakiya from './components/Imsakiya';
import Radio from './components/Radio';
import { View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.HOME);

  const renderContent = () => {
    switch (activeView) {
      case View.HOME:
        return <Home onViewChange={setActiveView} />;
      case View.TASBEEH:
        return <Tasbeeh />;
      case View.AZKAR:
        return <Azkar />;
      case View.MUSHAF:
        return <Mushaf />;
      case View.SERVICES:
        return <Services onViewChange={setActiveView} />;
      case View.IMSAKIYA:
        return <Imsakiya />;
      case View.RADIO:
        return <Radio />;
      default:
        return <Home onTasbeehClick={() => setActiveView(View.TASBEEH)} />;
    }
  };

  return (
    <Layout activeView={activeView} onViewChange={setActiveView}>
      <header className="mb-6 flex justify-between items-center">
         <div>
            <h1 className="text-2xl font-black text-red-800 tracking-tighter">الشمس</h1>
         </div>
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-100 border-2 border-white overflow-hidden shadow-sm">
               <img src="https://picsum.photos/seed/religious/100/100" alt="Avatar" className="w-full h-full object-cover" />
            </div>
         </div>
      </header>
      {renderContent()}
    </Layout>
  );
};

export default App;
