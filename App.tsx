import React, { useState } from 'react';
import { FrictionInput } from './components/FrictionInput';
import { EffectAnalysis } from './components/EffectAnalysis';
import { CapabilityMatrix } from './components/CapabilityMatrix';
import { ConsequenceCheck } from './components/ConsequenceCheck';
import { CompanyProfile, FrictionCategory, FrictionPoint } from './types';
import { DEFAULT_PROFILE, INITIAL_FRICTION_DATA } from './constants';
import { Calculator, BarChart3, AlertOctagon, Layers } from 'lucide-react';

const App = () => {
  // State
  const [activeTab, setActiveTab] = useState<number>(0);
  const [profile, setProfile] = useState<CompanyProfile>(DEFAULT_PROFILE);
  const [frictionData, setFrictionData] = useState<FrictionCategory[]>(INITIAL_FRICTION_DATA);

  // Handlers
  const updateFriction = (categoryIdx: number, itemId: string, field: keyof FrictionPoint, value: number) => {
    const newData = [...frictionData];
    const itemIndex = newData[categoryIdx].items.findIndex(i => i.id === itemId);
    if (itemIndex !== -1) {
      // Use type assertion to satisfy TS, though we know the fields align
      (newData[categoryIdx].items[itemIndex] as any)[field] = value;
      setFrictionData(newData);
    }
  };

  const tabs = [
    { id: 0, label: 'Nå-situasjon', icon: Calculator },
    { id: 1, label: 'Effekt-potensial', icon: BarChart3 },
    { id: 2, label: 'Systemstøtte', icon: Layers },
    { id: 3, label: 'Konsekvens', icon: AlertOctagon },
  ];

  return (
    <div className="min-h-screen pb-12">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="font-bold text-xl text-slate-800 tracking-tight flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-800 text-white rounded flex items-center justify-center font-serif italic">E</div>
              Effektmodell <span className="text-slate-400 font-normal hidden sm:inline">| {profile.name}</span>
            </div>
            
            {/* Simple Mobile-friendly Navigation */}
            <div className="flex space-x-1 sm:space-x-4 bg-slate-100 p-1 rounded-lg overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 0 && (
          <FrictionInput 
            profile={profile} 
            setProfile={setProfile} 
            frictionData={frictionData}
            updateFriction={updateFriction}
          />
        )}
        {activeTab === 1 && (
          <EffectAnalysis 
            profile={profile} 
            frictionData={frictionData} 
          />
        )}
        {activeTab === 2 && (
          <CapabilityMatrix 
             frictionData={frictionData}
          />
        )}
        {activeTab === 3 && (
          <ConsequenceCheck />
        )}
      </main>

    </div>
  );
};

export default App;