import React from 'react';
import { Card } from './ui/Card';
import { AlertTriangle, UserX, TrendingUp, Shuffle, Car } from 'lucide-react';

export const ConsequenceCheck: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
      
      {/* Header */}
      <div className="bg-slate-50 border-l-4 border-blue-600 p-4 rounded-r shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
          Beslutningskonsekvens
        </h2>
        <p className="text-slate-600 mt-2 text-sm max-w-3xl">
          Tallene er én ting. Risikoen ved å *ikke* gjøre noe er ofte større, men vanskeligere å regne på.
          Bruk punktene under til refleksjon.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-l-amber-400">
          <div className="flex items-start gap-3">
            <div className="bg-amber-100 p-2 rounded-full text-amber-600 mt-1">
              <UserX size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Personavhengighet</h3>
              <p className="text-sm text-slate-600 mt-2">
                Når systemene ikke henger sammen, er det mennesker som er limet. 
                <strong>Hvis én nøkkelperson i lønn er syk i 2 uker, stopper korrigeringer og oppfølging opp.</strong> 
                Systemer skal skalere, mennesker blir slitne.
              </p>
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-slate-400">
           <div className="flex items-start gap-3">
            <div className="bg-slate-100 p-2 rounded-full text-slate-600 mt-1">
              <TrendingUp size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Marginpress ved vekst</h3>
              <p className="text-sm text-slate-600 mt-2">
                <strong>Når dere vokser i antall biler og ansatte, vokser avklaringer og etterarbeid raskere enn omsetningen.</strong>
                I dagens rigg risikerer dere at vinninga går opp i spinninga.
              </p>
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-slate-400">
           <div className="flex items-start gap-3">
            <div className="bg-slate-100 p-2 rounded-full text-slate-600 mt-1">
              <Shuffle size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Styring på "Magefølelse"</h3>
              <p className="text-sm text-slate-600 mt-2">
                <strong>Prosjektledere styrer på kostbilder som er flere uker gamle.</strong>
                I et marked som strammer seg til, er det risikosport å ikke vite nøyaktig hvordan hvert prosjekt ligger an økonomisk akkurat nå.
              </p>
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-amber-400">
           <div className="flex items-start gap-3">
            <div className="bg-amber-100 p-2 rounded-full text-amber-600 mt-1">
              <Car size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Bil som irritasjonsmoment</h3>
              <p className="text-sm text-slate-600 mt-2">
                 Uklare rutiner og mye manuell oppfølging gjør bil til en kilde til intern misnøye.
                 <strong>Bil skal være et verktøy, ikke en diskusjon.</strong>
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="bg-slate-900 text-slate-300 p-6 rounded-lg text-center mt-8">
        <p className="text-lg font-medium mb-4">Hvis dere skulle rydde i dette uten å bytte noe system, hva hadde dere gjort først?</p>
        <p className="text-sm opacity-80 max-w-2xl mx-auto">
          "Det er dyrt å kjøpe nytt system, men det er enda dyrere å la være hvis dagens løsning hindrer dere i å tjene penger."
        </p>
      </div>
    </div>
  );
};