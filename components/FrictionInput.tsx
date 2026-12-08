import React, { useMemo } from 'react';
import { CompanyProfile, FrictionCategory, FrictionPoint, ImpactLevel, ProcessStage, FrequencyOption } from '../types';
import { Card } from './ui/Card';
import { SliderInput } from './ui/SliderInput';
import { Briefcase, HardHat, Clock, Signal, Info, Car } from 'lucide-react';
import { WORKING_WEEKS_PER_YEAR, FREQUENCY_MAP } from '../constants';

interface Props {
  profile: CompanyProfile;
  setProfile: (p: CompanyProfile) => void;
  frictionData: FrictionCategory[];
  updateFriction: (categoryId: number, itemId: string, field: keyof FrictionPoint, value: any) => void;
}

export const FrictionInput: React.FC<Props> = ({ profile, setProfile, frictionData, updateFriction }) => {
  
  // Calculate summary statistics
  const summary = useMemo(() => {
    let weeklyHours = 0;
    frictionData.forEach(cat => {
      cat.items.forEach(item => {
        const isField = item.affectedRoles.includes('Feltarbeider');
        const count = isField ? profile.employeesField : profile.employeesAdmin;
        const itemWeeklyHours = (item.frequencyPerWeek * item.minutesPerIncident) / 60;
        weeklyHours += (itemWeeklyHours * count);
      });
    });
    
    // Interval logic: Conservative (0.85), Realistic (1.0), Optimistic (1.15)
    // Rounding to nice numbers (nearest 5 or 25)
    const roundTo = (num: number, precision: number) => Math.round(num / precision) * precision;
    
    const weeklyBase = weeklyHours;
    const monthlyBase = weeklyHours * 4;
    const annualBase = weeklyHours * WORKING_WEEKS_PER_YEAR;

    return {
      week: {
        min: roundTo(weeklyBase * 0.85, 1),
        max: roundTo(weeklyBase * 1.15, 1)
      },
      month: {
        min: roundTo(monthlyBase * 0.85, 5),
        max: roundTo(monthlyBase * 1.15, 5)
      },
      year: {
        min: roundTo(annualBase * 0.85, 25),
        max: roundTo(annualBase * 1.15, 25)
      }
    };
  }, [frictionData, profile]);

  const processStages: ProcessStage[] = [
    'Før arbeid', 'Under arbeid', 'Etter arbeid', 'Ved lønnskjøring', 'Ved fakturering', 'Månedsavslutning', 'Ad hoc'
  ];

  const frequencyOptions: FrequencyOption[] = [
    'Daglig', 'Ukentlig', 'Månedlig', 'Kvartalsvis', 'Sjelden'
  ];

  const handleFrequencyChange = (catIdx: number, itemId: string, type: FrequencyOption) => {
    updateFriction(catIdx, itemId, 'frequencyType', type);
    // Update the numeric multiplier for calculations
    updateFriction(catIdx, itemId, 'frequencyPerWeek', FREQUENCY_MAP[type]);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header / Intro */}
      <div className="bg-slate-50 border-l-4 border-blue-600 p-4 rounded-r shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
          Nå-situasjon: Operativ Friksjon
        </h2>
        <p className="text-slate-600 mt-2 text-sm max-w-3xl">
          Vi starter med å se på prosessene, ikke pengene. Juster tallene under basert på hva dere opplever i en "vanlig dårlig uke". 
          Vær ærlig heller enn presis.
        </p>
      </div>

      {/* Company Profile Input */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Selskapsdata" className="md:col-span-1 h-full">
           <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Feltarbeidere</label>
              <div className="flex items-center mt-1 border rounded bg-white overflow-hidden">
                <div className="p-2 bg-slate-100 border-r"><HardHat size={18} className="text-slate-600"/></div>
                <input 
                  type="number" 
                  value={profile.employeesField}
                  onChange={(e) => setProfile({...profile, employeesField: Number(e.target.value)})}
                  className="w-full p-2 outline-none text-slate-900 font-medium bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Administrasjon</label>
              <div className="flex items-center mt-1 border rounded bg-white overflow-hidden">
                <div className="p-2 bg-slate-100 border-r"><Briefcase size={18} className="text-slate-600"/></div>
                <input 
                  type="number" 
                  value={profile.employeesAdmin}
                  onChange={(e) => setProfile({...profile, employeesAdmin: Number(e.target.value)})}
                  className="w-full p-2 outline-none text-slate-900 font-medium bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Kostpris per time (snitt)</label>
              <div className="flex items-center mt-1 border rounded bg-white overflow-hidden">
                <div className="p-2 bg-slate-100 border-r text-slate-600 text-sm font-bold">kr</div>
                <input 
                  type="number" 
                  value={profile.hourlyRate}
                  onChange={(e) => setProfile({...profile, hourlyRate: Number(e.target.value)})}
                  className="w-full p-2 outline-none text-slate-900 font-medium bg-white"
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">Inkl. sosiale kostnader, bil, utstyr, overhead.</p>
            </div>
           </div>
        </Card>

        {/* Friction Matrix */}
        <div className="md:col-span-2 space-y-6">
          {frictionData.map((cat, catIdx) => (
            <Card key={catIdx} title={cat.title}>
              {cat.title.includes('Bil') && (
                <div className="mb-6 p-3 bg-blue-50 border border-blue-100 rounded text-sm text-blue-800 flex items-start gap-3">
                   <Info size={18} className="shrink-0 mt-0.5" />
                   <div>
                     <strong>NB:</strong> Dette er ikke en firmabil-beregner. Skatt og satser er utelatt. 
                     Her ser vi kun på <em>tidstyven</em> knyttet til administrasjon, avklaringer og etterarbeid.
                   </div>
                </div>
              )}
              <div className="space-y-8 divide-y divide-slate-100">
                {cat.items.map((item) => (
                  <div key={item.id} className="pt-6 first:pt-0">
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                      <div>
                        <h4 className="font-semibold text-slate-800">{item.label}</h4>
                        <p className="text-sm text-slate-500 max-w-sm">{item.description}</p>
                      </div>
                      
                      {/* Process Stage & Impact */}
                      <div className="flex flex-col items-end gap-2">
                        <select 
                          className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-600 outline-none focus:border-blue-400"
                          value={item.processStage || 'Under arbeid'}
                          onChange={(e) => updateFriction(catIdx, item.id, 'processStage', e.target.value)}
                        >
                          {processStages.map(stage => (
                            <option key={stage} value={stage}>{stage}</option>
                          ))}
                        </select>

                        <div className="flex bg-slate-100 rounded-lg p-1 gap-1">
                          {(['Lav', 'Middels', 'Høy'] as ImpactLevel[]).map((level) => (
                             <button
                              key={level}
                              onClick={() => updateFriction(catIdx, item.id, 'impactLevel', level)}
                              className={`text-xs px-2 py-1 rounded transition-colors ${
                                item.impactLevel === level 
                                  ? 'bg-white shadow-sm text-slate-800 font-medium border border-slate-200' 
                                  : 'text-slate-400 hover:text-slate-600'
                              }`}
                            >
                              {level}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 bg-slate-50/50 p-4 rounded-lg border border-slate-100">
                      
                      {/* Frequency Selection */}
                      <div className="mb-6">
                        <div className="flex justify-between items-end mb-2">
                           <label className="text-sm font-medium text-slate-700 block">Hvor ofte skjer dette?</label>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {frequencyOptions.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => handleFrequencyChange(catIdx, item.id, opt)}
                              className={`px-3 py-1.5 text-xs font-medium rounded border transition-all ${
                                item.frequencyType === opt
                                  ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-2 italic">Velg det som beskriver normalen, ikke toppuker.</p>
                      </div>

                      <SliderInput 
                        label="Tid per gang (inkl. avklaring)?"
                        value={item.minutesPerIncident}
                        min={5}
                        max={120}
                        step={5}
                        onChange={(val) => updateFriction(catIdx, item.id, 'minutesPerIncident', val)}
                        unit="min"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Live Summary Footer */}
      <div className="bg-slate-900 text-white border border-slate-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
          <Clock className="text-blue-400" size={24} />
          <h3 className="text-lg font-semibold text-white">Estimert tapt tid</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Per uke</div>
            <div className="text-2xl font-bold text-white">{summary.week.min} – {summary.week.max} timer</div>
          </div>
          <div className="md:border-l md:border-r border-slate-700 md:px-8">
            <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Per måned</div>
            <div className="text-2xl font-bold text-white">{summary.month.min} – {summary.month.max} timer</div>
          </div>
          <div>
             <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Per år</div>
             <div className="text-3xl font-bold text-blue-400">{summary.year.min} – {summary.year.max} timer</div>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-slate-800 flex gap-3 items-start text-sm text-slate-400">
           <Signal size={16} className="shrink-0 mt-0.5" />
           <p>
             Mesteparten av dette tapet ligger vanligvis i <strong>administrasjon, avklaringer og etterarbeid</strong>, ikke ute i felt. 
             Tallene er vist som intervaller for å ta høyde for usikkerhet.
           </p>
        </div>
      </div>
    </div>
  );
};