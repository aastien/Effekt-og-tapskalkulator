export interface CompanyProfile {
  name: string;
  employeesField: number;
  employeesAdmin: number;
  hourlyRate: number; // Weighted average cost per hour (fully loaded)
  annualRevenue?: number;
}

export type Role = 'Feltarbeider' | 'Prosjektleder' | 'Økonomi' | 'Ledelse' | 'Lønn' | 'Admin';

export type ImpactLevel = 'Lav' | 'Middels' | 'Høy';

export type ProcessStage = 'Før arbeid' | 'Under arbeid' | 'Etter arbeid' | 'Ved lønnskjøring' | 'Ved fakturering' | 'Månedsavslutning' | 'Ad hoc';

export type FrequencyOption = 'Daglig' | 'Ukentlig' | 'Månedlig' | 'Kvartalsvis' | 'Sjelden';

export interface FrictionPoint {
  id: string;
  category: string;
  label: string;
  description: string;
  affectedRoles: Role[];
  processStage?: ProcessStage; // Where in the flow does this occur?
  
  // User Inputs
  frequencyType: FrequencyOption; // For UI selection
  frequencyPerWeek: number; // Calculated/Stored for math (Times per week per person)
  minutesPerIncident: number; // Minutes lost per incident
  impactLevel: ImpactLevel; // Potential for improvement
  
  // Calculated
  annualHoursLost: number;
  annualCost: number;
}

export interface FrictionCategory {
  title: string;
  items: FrictionPoint[];
}

export type Scenario = 'Konservativ' | 'Realistisk' | 'Optimistisk';

export interface ImprovementInterval {
  scenario: Scenario;
  percentage: number; // 0.1 to 1.0
  color: string;
}

export type RootCause = 'rutine' | 'system' | 'kombinasjon';

export interface CapabilityInsight {
  frictionId: string;
  realityDescription: string; 
  defaultRootCause: RootCause; // New: Predetermine the likely cause
  requiredCapabilities: string[]; // New: List of specific capabilities
  solutionPatterns: string; 
  questions: string[]; 
}