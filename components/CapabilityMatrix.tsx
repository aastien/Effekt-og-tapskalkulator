import React, { useState } from 'react';
import { FrictionCategory, CapabilityInsight, RootCause } from '../types';
import { Card } from './ui/Card';
import { CAPABILITY_DATA } from '../constants';
import { AlertCircle, HelpCircle, ArrowRight, Lightbulb, PauseCircle, Users, Layout, GitMerge, AlertTriangle } from 'lucide-react';

interface Props {
  frictionData: FrictionCategory[];
}

export const CapabilityMatrix: React.FC<Props> = ({ frictionData }) => {
  const activeFrictionPoints = frictionData.flatMap(cat => 
    cat.items.filter(item => 
      item.minutesPerIncident > 0 && 
      CAPABILITY_DATA[item.id]
    ).map(item => ({ ...item, categoryTitle: cat.title }))
  );

  const [selectedId, setSelectedId] = useState<string>(
    activeFrictionPoints.length > 0 ? activeFrictionPoints[0].id : ''
  );
  
  // Local state to track user's choice of root cause per item. 
  // Initialized with the defaults from constants, but changeable.
  const [rootCauses, setRootCauses] = useState<Record<string, RootCause>>(() => {
    const initial: Record<string, RootCause> = {};
    activeFrictionPoints.forEach(p => {
      if (CAPABILITY_DATA[p.id]) {
        initial[p.id] = CAPABILITY_DATA[p.id].defaultRootCause;
      }
    });
    return initial;
  });

  const currentAdvice = CAPABILITY_DATA[selectedId];
  const currentFriction = activeFrictionPoints.find(f => f.id === selectedId);
  const currentRootCause = rootCauses[selectedId];

  const handleRootCauseChange = (id: string, cause: RootCause) => {
    setRootCauses(prev => ({ ...prev, [id]: cause }));
  };

  if (activeFrictionPoints.length === 0) {
    return (
      <div className="text-center p-12 text-slate-500">
        <p>Ingen vesentlig friksjon funnet i trinn 1. Gå tilbake og juster hvis dette ikke stemmer.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="bg-slate-50 border-l-4 border-blue-600 p-4 rounded-r shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
          Systemstøtte & Kapabiliteter
        </h2>
        <p className="text-slate-600 mt-2 text-sm max-w-3xl">
          Her skiller vi mellom hva som er rutiner og hva som er systembegrensninger. 
          Ikke alt løses med nytt system.
        </p>
      </div>

      {/* The Pause / Reflection Block - Explicit Stop Point */}
      <div className="bg-slate-900 text-white p-6 rounded-lg shadow-md border-l-4 border-amber-500">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="bg-amber-500/20 p-3 rounded-full shrink-0">
             <PauseCircle className="text-amber-400" size={32} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-amber-50 mb-1">Før vi snakker om system:</h3>
            <p className="text-slate-300 text-sm max-w-2xl">
              Hvilke av disse friksjonspunktene ville dere forsøkt å rydde i selv, gjennom rutiner og ledelse, 
              <strong>uten</strong> å bytte noe system? Det er ofte det billigste tiltaket.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Sidebar: Navigation */}
        <div className="lg:col-span-4 space-y-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 px-1">Dine friksjonspunkter</p>
          {activeFrictionPoints.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`w-full text-left p-3 rounded-lg border transition-all text-sm flex items-center justify-between ${
                selectedId === item.id 
                  ? 'bg-blue-50 border-blue-200 shadow-sm ring-1 ring-blue-200' 
                  : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-600'
              }`}
            >
              <span className={`font-medium ${selectedId === item.id ? 'text-blue-900' : ''}`}>
                {item.label}
              </span>
              {selectedId === item.id && <ArrowRight size={16} className="text-blue-500" />}
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-8">
          {currentAdvice && currentFriction ? (
            <div className="space-y-6">
              
              {/* Context Card */}
              <Card>
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-slate-100 p-2 rounded-full mt-1 shrink-0">
                    <AlertCircle className="text-slate-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">{currentFriction.label}</h3>
                    <p className="text-slate-600 italic text-sm">"{currentAdvice.realityDescription}"</p>
                  </div>
                </div>

                {/* Root Cause Selection */}
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Hva er hovedårsaken?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    
                    <button 
                      onClick={() => handleRootCauseChange(selectedId, 'rutine')}
                      className={`p-3 rounded border text-left text-sm transition-all flex flex-col gap-2 ${
                        currentRootCause === 'rutine' 
                        ? 'bg-white border-amber-400 ring-1 ring-amber-400 text-slate-800 shadow-sm' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        <Users size={16} className={currentRootCause === 'rutine' ? "text-amber-500" : "text-slate-400"} />
                        Rutine/Ledelse
                      </div>
                      <span className="text-xs opacity-80">"Folk må bli flinkere"</span>
                    </button>

                    <button 
                      onClick={() => handleRootCauseChange(selectedId, 'system')}
                      className={`p-3 rounded border text-left text-sm transition-all flex flex-col gap-2 ${
                        currentRootCause === 'system' 
                        ? 'bg-white border-blue-500 ring-1 ring-blue-500 text-slate-800 shadow-sm' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        <Layout size={16} className={currentRootCause === 'system' ? "text-blue-500" : "text-slate-400"} />
                        Systemstøtte
                      </div>
                      <span className="text-xs opacity-80">"Systemet mangler støtte"</span>
                    </button>

                    <button 
                      onClick={() => handleRootCauseChange(selectedId, 'kombinasjon')}
                      className={`p-3 rounded border text-left text-sm transition-all flex flex-col gap-2 ${
                        currentRootCause === 'kombinasjon' 
                        ? 'bg-white border-slate-600 ring-1 ring-slate-600 text-slate-800 shadow-sm' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold">
                         <GitMerge size={16} className={currentRootCause === 'kombinasjon' ? "text-slate-600" : "text-slate-400"} />
                        Kombinasjon
                      </div>
                      <span className="text-xs opacity-80">"System tillater dårlig rutine"</span>
                    </button>

                  </div>

                  {/* Dynamic Warning based on choice */}
                  {currentRootCause === 'rutine' && (
                    <div className="mt-4 flex items-start gap-2 text-xs text-amber-700 bg-amber-50 p-2 rounded border border-amber-100">
                      <AlertTriangle size={14} className="mt-0.5 shrink-0"/>
                      <span><strong>Viktig vurdering:</strong> Hvis dette primært er et rutineproblem, vil ikke et nytt system alene løse utfordringen. Start med opplæring og tydeligere krav.</span>
                    </div>
                  )}
                </div>
              </Card>

              {/* Capability Analysis (Only if System or Combo is selected) */}
              {(currentRootCause === 'system' || currentRootCause === 'kombinasjon') && (
                <div className="relative animate-in fade-in duration-500">
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200 -z-10 hidden sm:block"></div>
                  
                  <div className="bg-blue-600 text-white p-6 rounded-lg shadow-md mb-6 relative overflow-hidden">
                     <div className="flex items-start gap-4 relative z-10">
                      <div className="bg-blue-500/50 p-2 rounded-full mt-1 shrink-0 ring-1 ring-blue-400">
                        <Lightbulb className="text-yellow-300" size={24} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-blue-100 text-xs font-bold uppercase tracking-wider mb-3">Dette krever systemkapabiliteter som:</h4>
                        <ul className="space-y-2">
                          {currentAdvice.requiredCapabilities.map((cap, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm font-medium leading-relaxed">
                              <span className="text-blue-300 mt-1.5">•</span>
                              {cap}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Solution Patterns */}
                  <Card title="Hvordan fungerer dette i praksis?" className="mb-6">
                     <p className="text-sm text-slate-600 mb-4 leading-relaxed">{currentAdvice.solutionPatterns}</p>
                     
                     <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium">Elkjøp-analogien</span>
                        <span className="text-xs text-slate-500">Dette er et "tilvalg" som skaper handlingsrom, ikke en standardfunksjon.</span>
                     </div>
                  </Card>
                </div>
              )}

              {/* Reflection Questions */}
              <div className="bg-slate-50 text-slate-700 border border-slate-200 p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-4">
                  <HelpCircle size={20} className="text-slate-400" />
                  <h4 className="font-bold text-sm uppercase tracking-wide">Refleksjonsspørsmål</h4>
                </div>
                <ul className="space-y-3">
                  {currentAdvice.questions.map((q, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <span className="text-slate-400 font-bold mt-0.5">•</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400">
              Velg et punkt fra listen for å se analyse.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};