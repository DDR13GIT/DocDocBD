export enum Specialty {
  CARDIOLOGIST = "Cardiologist",
  DERMATOLOGIST = "Dermatologist",
  GENERAL_PHYSICIAN = "General Physician",
  GASTROENTEROLOGIST = "Gastroenterologist",
  NEUROLOGIST = "Neurologist",
  ORTHOPEDIC = "Orthopedic Surgeon",
  PEDIATRICIAN = "Pediatrician",
  GYNECOLOGIST = "Gynecologist",
  ENT = "ENT Specialist",
  PSYCHIATRIST = "Psychiatrist"
}

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty;
  hospital: string;
  location: string;
  experience: string;
  availability: string;
  fee: string;
  image: string;
  phone: string;
  rating: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  relatedSpecialty?: Specialty;
}

export interface SymptomAnalysisResult {
  specialty: Specialty;
  reasoning: string;
  severity: 'Low' | 'Moderate' | 'High' | 'Emergency';
  advice: string;
}
