import { FrictionCategory, ImprovementInterval, FrequencyOption, CapabilityInsight } from './types';

export const DEFAULT_PROFILE = {
  name: "Ditt Selskap AS",
  employeesField: 10,
  employeesAdmin: 2,
  hourlyRate: 850, // Conservative internal cost price
};

// 44 working weeks is a conservative estimate for Norway (holidays, sick leave etc removed)
export const WORKING_WEEKS_PER_YEAR = 44; 

export const SCENARIOS: ImprovementInterval[] = [
  { scenario: 'Konservativ', percentage: 0.20, color: 'bg-slate-400' },
  { scenario: 'Realistisk', percentage: 0.45, color: 'bg-slate-600' },
  { scenario: 'Optimistisk', percentage: 0.70, color: 'bg-blue-600' },
];

export const FREQUENCY_MAP: Record<FrequencyOption, number> = {
  'Daglig': 5,
  'Ukentlig': 1,
  'Månedlig': 0.25,
  'Kvartalsvis': 0.08,
  'Sjelden': 0.02
};

export const INITIAL_FRICTION_DATA: FrictionCategory[] = [
  {
    title: "Fangst av data og timer",
    items: [
      {
        id: "missing_hours",
        category: "Datafangst",
        label: "Manglende/Glemte timer",
        description: "Timer som aldri blir registrert fordi de glemmes før ukeslutt.",
        affectedRoles: ['Feltarbeider', 'Prosjektleder'],
        processStage: 'Etter arbeid',
        frequencyType: 'Ukentlig',
        frequencyPerWeek: 2, 
        minutesPerIncident: 15,
        impactLevel: 'Middels',
        annualHoursLost: 0,
        annualCost: 0
      },
      {
        id: "late_registration",
        category: "Datafangst",
        label: "Etterregistrering (Skippertak)",
        description: "Tid brukt på å rekonstruere hva som ble gjort forrige uke.",
        affectedRoles: ['Feltarbeider'],
        processStage: 'Etter arbeid',
        frequencyType: 'Ukentlig',
        frequencyPerWeek: 1,
        minutesPerIncident: 30,
        impactLevel: 'Middels',
        annualHoursLost: 0,
        annualCost: 0
      },
      {
        id: "materials_leak",
        category: "Datafangst",
        label: "Materiell som ikke viderefaktureres",
        description: "Småmateriell og hentelapper som ikke knyttes til ordre.",
        affectedRoles: ['Feltarbeider', 'Prosjektleder'],
        processStage: 'Under arbeid',
        frequencyType: 'Ukentlig',
        frequencyPerWeek: 3,
        minutesPerIncident: 10,
        impactLevel: 'Lav',
        annualHoursLost: 0,
        annualCost: 0
      }
    ]
  },
  {
    title: "Bilhold og Logistikk",
    items: [
      {
        id: "car_logs",
        category: "Bil",
        label: "Kjørebok føres ujevnt eller for sent",
        description: "Jakt på manglende turer og rekonstruksjon av kjøring.",
        affectedRoles: ['Feltarbeider', 'Økonomi', 'Lønn'],
        processStage: 'Ved lønnskjøring',
        frequencyType: 'Månedlig',
        frequencyPerWeek: 0.25,
        minutesPerIncident: 45,
        impactLevel: 'Middels',
        annualHoursLost: 0,
        annualCost: 0
      },
      {
        id: "payroll_correction",
        category: "Bil",
        label: "Lønn og skatt korrigeringer i etterkant",
        description: "Retting av feil innrapportering eller glemte turer.",
        affectedRoles: ['Økonomi', 'Lønn'],
        processStage: 'Ved lønnskjøring',
        frequencyType: 'Månedlig',
        frequencyPerWeek: 0.25,
        minutesPerIncident: 60,
        impactLevel: 'Høy',
        annualHoursLost: 0,
        annualCost: 0
      },
      {
        id: "cost_allocation",
        category: "Bil",
        label: "Bilkostnader fordeles feil på prosjekt",
        description: "Manuelt arbeid med å splitte bom, drivstoff og leasing på riktig prosjekt.",
        affectedRoles: ['Prosjektleder', 'Økonomi'],
        processStage: 'Ved fakturering',
        frequencyType: 'Ukentlig',
        frequencyPerWeek: 1,
        minutesPerIncident: 20,
        impactLevel: 'Middels',
        annualHoursLost: 0,
        annualCost: 0
      },
      {
        id: "car_incidents",
        category: "Bil",
        label: "Skader, bom, drivstoff, bøter håndteres manuelt",
        description: "Administrasjon av det uforutsette rundt bilholdet.",
        affectedRoles: ['Admin', 'Økonomi'],
        processStage: 'Ad hoc',
        frequencyType: 'Månedlig',
        frequencyPerWeek: 0.25,
        minutesPerIncident: 40,
        impactLevel: 'Middels',
        annualHoursLost: 0,
        annualCost: 0
      }
    ]
  },
  {
    title: "Administrasjon og Kvalitet",
    items: [
      {
        id: "invoice_correction",
        category: "Admin",
        label: "Korrigering av fakturagrunnlag",
        description: "Tid brukt på å flytte timer/varer eller kreditere feil faktura.",
        affectedRoles: ['Prosjektleder', 'Økonomi'],
        processStage: 'Ved fakturering',
        frequencyType: 'Ukentlig',
        frequencyPerWeek: 2, 
        minutesPerIncident: 45,
        impactLevel: 'Middels',
        annualHoursLost: 0,
        annualCost: 0
      },
      {
        id: "double_entry",
        category: "Admin",
        label: "Dobbeltregistrering",
        description: "Manuell overføring av data mellom systemer (eks. ordre til lønn).",
        affectedRoles: ['Økonomi', 'Ledelse'],
        processStage: 'Månedsavslutning',
        frequencyType: 'Ukentlig',
        frequencyPerWeek: 5,
        minutesPerIncident: 15,
        impactLevel: 'Høy',
        annualHoursLost: 0,
        annualCost: 0
      }
    ]
  }
];

export const CAPABILITY_DATA: Record<string, CapabilityInsight> = {
  missing_hours: {
    frictionId: 'missing_hours',
    realityDescription: "Montører glemmer småjobber eller 'usynlig tid' (kjøring, rigg) når de prøver å huske uken som gikk på fredag ettermiddag.",
    defaultRootCause: 'kombinasjon',
    requiredCapabilities: [
      "Lav terskel for registrering i felt (få klikk)",
      "Mulighet for å 'kopiere forrige uke' for repetitive jobber",
      "Sanntidsfangst på mobil som føles som et verktøy, ikke admin"
    ],
    solutionPatterns: "Systemer som krever manuell inntasting i etterkant øker risikoen for tap. Prosessorienterte løsninger foreslår timer basert på ordrehistorikk.",
    questions: [
      "Hvor ofte må dere ringe en ansatt for å spørre 'hva gjorde du på tirsdag'?",
      "Fakturere dere faktisk for medgått tid, eller fakturerer dere for 'husket tid'?",
      "Er det enklere for montøren å la være å føre en halvtime enn å åpne appen?"
    ]
  },
  late_registration: {
    frictionId: 'late_registration',
    realityDescription: "Det 'store skippertaket' hver fredag eller mandag morgen. Kvaliteten på data faller, og beskrivelser blir generiske ('Jobbet').",
    defaultRootCause: 'rutine', // Often starts as routine, but system can help
    requiredCapabilities: [
      "Varsling og 'vennlig dulting' før ukeslutt",
      "Sperrer som hindrer ukeslutt før timer er godkjent",
      "Ekstremt enkel start/stopp funksjonalitet"
    ],
    solutionPatterns: "Løsninger som krever mange obligatoriske felt fører ofte til 'fredagsføring'. Gode feltløsninger minimerer antall klikk.",
    questions: [
      "Føles timeregistrering som 'admin-arbeid' for montørene, eller en del av jobben?",
      "Hvor detaljerte er arbeidsbeskrivelsene når de skrives 5 dager på etterskudd?",
      "Hva skjer med faktureringstakten når timene kommer sent inn?"
    ]
  },
  materials_leak: {
    frictionId: 'materials_leak',
    realityDescription: "Hentelapper fra grossist blir liggende i varebilen. Småmateriell fra lageret blir ikke notert fordi 'det bare var en pakke skruer'.",
    defaultRootCause: 'system',
    requiredCapabilities: [
      "Automatisk match mellom grossistfaktura og ordre (EDI)",
      "Strekkodescanning av lageruttak i felt",
      "Synlighet på dekningsbidrag per ordre i sanntid"
    ],
    solutionPatterns: "Uten integrasjon må noen sitte manuelt og sjekke faktura mot ordre. Med integrasjon (EDI) flyter materiellet automatisk til riktig prosjekt.",
    questions: [
      "Hvor mange prosent av grossistfakturaen viderefaktureres faktisk?",
      "Hvem har ansvaret for å sjekke at alt materiell er kommet med?",
      "Hvordan håndterer dere materiell tatt ut fra eget lager?"
    ]
  },
  car_logs: {
    frictionId: 'car_logs',
    realityDescription: "En evig jakt på 'hvem kjørte hvor' ved månedsslutt. Manuelle lister som ikke stemmer med bompasseringer.",
    defaultRootCause: 'system',
    requiredCapabilities: [
      "Automatisk kobling mellom GPS-data og prosjekt",
      "Forslag til kjørebok basert på timeregistrering",
      "Automatisert fordeling av bompenger på prosjekt"
    ],
    solutionPatterns: "Frittstående kjørebøker løser skattekravet, men skaper admin-jobb. Integrerte kjørebøker løser både skatt og prosjektfordeling.",
    questions: [
      "Sitter dere med to skjermer (kart på den ene, lønn på den andre) for å sjekke kjøring?",
      "Hvor ofte må dere gjette hvilket prosjekt en tur tilhører?",
      "Er de ansatte redde for å bli 'overvåket', eller ser de fordelen med å slippe manuell bok?"
    ]
  },
  payroll_correction: {
    frictionId: 'payroll_correction',
    realityDescription: "Lønnsansvarlig bruker dager på å rette feilføringer, jage manglende timer og dobbeltsjekke overtidstillegg.",
    defaultRootCause: 'system',
    requiredCapabilities: [
      "Automatisk lønnsberegning basert på tidspunkt (regelmotor)",
      "Sperrer for ugyldige valg ved inntasting",
      "Synlig saldo for avspasering/ferie for den ansatte"
    ],
    solutionPatterns: "Enkle systemer er bare digitale timelister (input = output). Avanserte systemer er regelmotorer som vasker dataene før lønn får dem.",
    questions: [
      "Hvor mye tid bruker lønningsansvarlig på detektivarbeid?",
      "Stoler dere blindt på timelistene, eller sjekker dere alt manuelt?",
      "Hva skjer hvis lønningsansvarlig blir syk dagen før lønnskjøring?"
    ]
  },
  cost_allocation: {
    frictionId: 'cost_allocation',
    realityDescription: "Prosjektleder ser ikke de reelle kostnadene (bil, bom, småmateriell) før lenge etter at prosjektet er ferdig.",
    defaultRootCause: 'system',
    requiredCapabilities: [
      "Sanntidskostnad: Kostnader treffer prosjektet når de oppstår",
      "Automatisk fordeling av felleskostnader",
      "Live dekningsbidrag i prosjektleders dashbord"
    ],
    solutionPatterns: "I regnskapsorienterte systemer kommer kosten når faktura bokføres. I operative systemer kommer kosten når aktiviteten skjer.",
    questions: [
      "Styrer dere prosjekter basert på sanntidstall eller 'gamle nyheter'?",
      "Hvor ofte opplever dere at et prosjekt gikk i minus uten at dere så det komme?",
      "Er det enkelt å se dekningsbidraget per dag/uke?"
    ]
  },
  invoice_correction: {
    frictionId: 'invoice_correction',
    realityDescription: "Faktura sendes ut med feil, eller må holdes tilbake fordi underlag mangler. Kunder klager på uoversiktlige vedlegg.",
    defaultRootCause: 'kombinasjon',
    requiredCapabilities: [
      "Samlet fakturagrunnlag (tid, materiell, dok) i én visning",
      "Støtte for fastpris og tillegg i samme ordre",
      "Enkel flytting av poster mellom ordre/linjer"
    ],
    solutionPatterns: "Manuell sammenstilling gir høy feilrate. Prosessflyt der fakturagrunnlag bygges løpende gir 'klikk-og-send' fakturering.",
    questions: [
      "Hvor lang tid tar det fra en jobb er ferdig til faktura er sendt?",
      "Hvor ofte krediterer dere fakturaer på grunn av feil?",
      "Må prosjektleder bruke tid på å 'vaske' fakturagrunnlaget før det sendes økonomi?"
    ]
  },
  double_entry: {
    frictionId: 'double_entry',
    realityDescription: "Samme data (kunde, ordre, timer) tastes inn i flere systemer. Høy risiko for tastefeil og manglende synk.",
    defaultRootCause: 'system',
    requiredCapabilities: [
      "Masterdata-prinsipp: Registrer én gang, bruk overalt",
      "Toveis synk mellom fagsystem og økonomi",
      "Felles database for prosjekt og ressurs"
    ],
    solutionPatterns: "API-integrasjoner er bra, men felles database er best. Målet er null dobbeltregistrering.",
    questions: [
      "Hvor mange steder må dere opprette en ny ansatt eller kunde?",
      "Hvis dere endrer en ordre i ett system, oppdateres det i de andre?",
      "Hvor frustrerende er det for ansatte å forholde seg til 3-4 ulike pålogginger?"
    ]
  },
  car_incidents: {
    frictionId: 'car_incidents',
    realityDescription: "Bøter, skader og EU-kontroll håndteres ad-hoc via e-post og gule lapper. Ingen totaloversikt over bilkostnad.",
    defaultRootCause: 'rutine',
    requiredCapabilities: [
      "Eget dashbord for bilparken med varsling på frister",
      "Digital skademelding knyttet til bil og ansatt",
      "Totaloversikt over kostnader per bil (TCO)"
    ],
    solutionPatterns: "Excel-ark fungerer opp til 5 biler. Over det kreves dedikert støtte for flåtestyring for å unngå unødvendige kostnader.",
    questions: [
      "Vet dere hva hver enkelt bil faktisk koster dere per år (TCO)?",
      "Hvem passer på at EU-kontroll og service blir tatt i tide?",
      "Hvordan følger dere opp skader og egenandeler mot ansatte?"
    ]
  }
};