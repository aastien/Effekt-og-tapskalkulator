import React, { useMemo } from 'react';
import { CompanyProfile, FrictionCategory, FrictionPoint, ImprovementInterval } from '../types';
import { Card } from './ui/Card';
import { WORKING_WEEKS_PER_YEAR, SCENARIOS } from '../constants';
import { TrendingDown, ArrowRight, Activity, Users, CheckCircle, Clock } from 'lucide-react';

interface Props {
  profile: CompanyProfile;
  frictionData: FrictionCategory[];
}

export const EffectAnalysis: React.FC<Props> = ({ profile, frictionData }) => {

  // Logic: Calculate total annual loss based on inputs
  const calculation = useMemo(() => {
    let totalHoursLost = 0;
    let totalCost = 0;
    let adminHours = 0;
    let fieldHours = 0;

    frictionData.forEach(cat => {
      cat.items.forEach(item => {
        const isField = item.affectedRoles.includes('Feltarbeider');
        const count = isField ? profile.employeesField : profile.employeesAdmin;

        // frequencyPerWeek is now maintained via the button logic in FrictionInput, 
        // so we can use it directly here.
        const weeklyHoursLostPerPerson = (item.frequencyPerWeek * item.minutesPerIncident) / 60;
        const annualHours = weeklyHoursLostPerPerson * WORKING_WEEKS_PER_YEAR * count;
        
        totalHoursLost += annualHours;
        totalCost += (annualHours * profile.hourlyRate);

        if (isField) fieldHours += annualHours;
        else adminHours += annualHours;
      });
    });

    // Create intervals for display (+/- 15% uncertainty)
    const roundTo = (num: number) => {
        if (num > 100000) return Math.round(num / 50000) * 50000;
        return Math.round(num / 1000) * 1000;
    };

    const costMin = roundTo(totalCost * 0.85);
    const costMax = roundTo(totalCost * 1.15);

    return { totalHoursLost, totalCost, costMin, costMax, adminHours, fieldHours };
  }, [profile, frictionData]);


  // Format currency
  const formatNOK = (amount: number) => {
    return new Intl.NumberFormat('no-NO', { 
      style: 'currency', 
      currency: 'NOK',
      maximumSignificantDigits: 3 
    }).format(amount);
  };

  const hasCarFriction = frictionData.some(cat => cat.title.includes('Bil') && cat.items.some(i => i.minutesPerIncident > 0));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
      
      {/* Header */}
      <div className="bg-slate-50 border-l-4 border-blue-600 p-4 rounded-r shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
          Estimert kapasitet bundet i friksjon
        </h2>
        <p className="text-slate-600 mt-2 text-sm max-w-3xl">
          Basert på friksjonen du har beskrevet, har vi her beregnet hvor mye kapasitet som bindes opp i avklaringer og etterarbeid.
          Dette er ikke "tapte penger", men tid som kunne vært brukt verdiskapende.
        </p>
      </div>

      {/* The Current Loss "Anchor" */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 text-white border border-slate-800 rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4 opacity-80">
            <Clock size={20} />
            <span className="uppercase tracking-wider text-xs font-bold">Verdi av bundet kapasitet (årlig)</span>
          </div>
          
          <div className="mb-2">
            <div className="text-3xl sm:text-4xl font-bold text-white">
              {formatNOK(calculation.costMin)} – {formatNOK(calculation.costMax)}
            </div>
          </div>
          
          <p className="text-slate-400 text-sm mb-6">
            Dette tilsvarer ca. {Math.round(calculation.totalHoursLost * 0.85)} – {Math.round(calculation.totalHoursLost * 1.15)} timer med administrasjon, venting og retting.
          </p>

          <div className="p-3 bg-slate-800/50 rounded border border-slate-700 text-sm text-slate-300 flex gap-3 items-start">
            <Users size={18} className="text-slate-400 shrink-0 mt-0.5" />
            <div>
               <p className="font-semibold text-slate-200 mb-1">Hvem bærer byrden?</p>
               <p>
                 Selv om registreringer skjer ute, ligger ofte den store belastningen i 
                 <span className="text-white font-medium"> administrativt etterarbeid</span> og 
                 <span className="text-white font-medium"> forsinkelser i beslutninger</span>.
               </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
           <Card title="Hvor oppstår kapasitetstapet?" className="h-full flex flex-col justify-center">
            <p className="text-sm text-slate-500 mb-4">Fordeling basert på dine input:</p>
            <div className="space-y-4">
              {frictionData.map((cat, idx) => {
                let catCost = 0;
                cat.items.forEach(item => {
                  const isField = item.affectedRoles.includes('Feltarbeider');
                  const count = isField ? profile.employeesField : profile.employeesAdmin;
                  catCost += ((item.frequencyPerWeek * item.minutesPerIncident) / 60) * WORKING_WEEKS_PER_YEAR * count * profile.hourlyRate;
                });
                const percent = calculation.totalCost > 0 ? (catCost / calculation.totalCost) * 100 : 0;
                
                return (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">{cat.title}</span>
                      <span className="text-slate-500">{Math.round(percent)}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-slate-400 h-2 rounded-full" style={{ width: `${percent}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Car Specific Drivers if active */}
      {hasCarFriction && (
        <Card title="Konsekvens av forbedring: Bil & Logistikk">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-slate-50 rounded border border-slate-100">
              <div className="flex items-center gap-2 mb-2 text-slate-800 font-semibold">
                <CheckCircle size={18} className="text-slate-600" />
                Mindre etterarbeid
              </div>
              <p className="text-sm text-slate-600">
                Frigjør tid fra korrigeringer i lønn og økonomi. Færre telefoner for å "jage" kjørebøker.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded border border-slate-100">
               <div className="flex items-center gap-2 mb-2 text-slate-800 font-semibold">
                <CheckCircle size={18} className="text-slate-600" />
                Raskere prosjektkost
              </div>
              <p className="text-sm text-slate-600">
                 Bilkostnader treffer prosjektet løpende. Gir riktigere dekningsbidrag og beslutningsgrunnlag.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Scenario Analysis */}
      <Card title="Totalt potensial av redusert friksjon">
        <p className="text-sm text-slate-500 mb-8">
          Vi kan ikke fjerne all friksjon. Men hva skjer hvis vi reduserer den med X%?
          Tallene under viser <strong>frigjort verdi</strong>, ikke nødvendigvis sparte penger.
        </p>

        <div className="space-y-8">
          {SCENARIOS.map((scenario) => {
            // Calculate range for savings
            const savingsMin = calculation.costMin * scenario.percentage;
            const savingsMax = calculation.costMax * scenario.percentage;
            
            return (
              <div key={scenario.scenario} className="relative">
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${scenario.color}`}></span>
                    <h4 className="font-bold text-slate-700">{scenario.scenario} ({scenario.percentage * 100}%)</h4>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-slate-800">
                      {formatNOK(savingsMin)} – {formatNOK(savingsMax)}
                    </div>
                    <div className="text-xs text-slate-500">estimert frigjort verdi</div>
                  </div>
                </div>
                
                {/* Visual Bar */}
                <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden flex">
                  <div 
                    className={`h-full ${scenario.color} opacity-80 transition-all duration-1000`} 
                    style={{ width: `${scenario.percentage * 100}%` }}
                  ></div>
                </div>
                
                {/* Description of what this means operationally */}
                <div className="mt-2 text-xs text-slate-500 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {scenario.scenario === 'Konservativ' && (
                    <span className="md:col-span-3">Fjerner de groveste dobbeltregistreringene. Bedre flyt i bilbilag.</span>
                  )}
                  {scenario.scenario === 'Realistisk' && (
                    <span className="md:col-span-3">Feltarbeidere registrerer fortløpende. Automatisert overføring til lønn. Riktig bilkost.</span>
                  )}
                  {scenario.scenario === 'Optimistisk' && (
                    <span className="md:col-span-3">Sanntidskalkyler. Automatisk fakturering. Ingen manuelle avvik på bil eller timer.</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};