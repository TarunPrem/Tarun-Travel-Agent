export interface FlightInfo {
  flightNo: string;
  airline: string;
  departure: string;
  arrival: string;
  dateTime: string;
  status: 'On Time' | 'Delayed' | 'Cancelled' | 'Boarding';
}

export interface HotelInfo {
  name: string;
  address: string;
  reservationNo: string;
  checkIn: string;
  checkOut: string;
}

export interface TrainInfo {
  route: string;
  trainNo: string;
  departureTime: string;
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'upcoming' | 'past';
  flights: FlightInfo[];
  hotels: HotelInfo[];
  trains: TrainInfo[];
  chaosFactor: 'Low' | 'Moderate' | 'High';
}

export type ChaosCategory = 
  | 'flight_delayed'
  | 'flight_cancelled'
  | 'missed_train'
  | 'lost_luggage'
  | 'bad_weather'
  | 'lost_wallet'
  | 'medical_emergency'
  | 'scam_suspected'
  | 'missed_connection'
  | 'severe_weather'
  | 'custom_chaos';

export interface RecoveryStep {
  text: string;
  completed: boolean;
  notes?: string;
}

export interface ImmediateActionItem {
  title: string;
  desc: string;
  relativeTime: string;
}

export interface EmergencyContact {
  name: string;
  info: string;
  type: string;
}

export interface BudgetImpactDetail {
  expense: string;
  cost: number;
  isCovered: boolean;
  notes: string;
}

export interface BudgetImpactSummary {
  items: BudgetImpactDetail[];
  totalExpectedCost: number;
  estimatedReimbursement: number;
}

export interface AlternateActivity {
  title: string;
  desc: string;
  bookingUrl?: string; // Optional url or info
}

export interface SafetyRecommendation {
  hazard: string;
  advice: string;
}

export interface TimelineNode {
  time: string;
  stage: string;
  action: string;
  iconType: string; // 'alert', 'check', 'phone', 'wallet', 'luggage' etc.
}

export interface StructuredRecoveryPlan {
  immediateActions: ImmediateActionItem[];
  emergencyContacts: EmergencyContact[];
  budgetImpact: BudgetImpactSummary;
  alternateActivities: AlternateActivity[];
  safetyRecommendations: SafetyRecommendation[];
  timeline: TimelineNode[];
}

export interface ChaosReport {
  id: string;
  category: ChaosCategory;
  tripId: string;
  description: string;
  timestamp: string;
  status: 'reported' | 'mitigating' | 'resolved';
  recoveryPlan: string; // Plain old Markdown or fallback textual explanation
  steps: RecoveryStep[];
  structuredPlan?: StructuredRecoveryPlan;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isOffline?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  frequentFlyerNo: string;
  passportCountry: string;
  insuranceName: string;
  insurancePolicyNo: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  homeAirport: string;
}
