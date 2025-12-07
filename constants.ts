import { Doctor, Specialty } from './types';

// A mock database of doctors in Bangladesh
export const DOCTORS_DB: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Devi Shetty (Visiting)',
    specialty: Specialty.CARDIOLOGIST,
    hospital: 'Imperial Hospital',
    location: 'Chittagong',
    experience: '35 Years',
    availability: 'Mon-Wed 10:00 AM - 2:00 PM',
    fee: '2500 BDT',
    image: 'https://picsum.photos/100/100?random=1',
    phone: '+880 1711-000001',
    rating: 4.9
  },
  {
    id: '2',
    name: 'Prof. Dr. M. A. Zaman',
    specialty: Specialty.CARDIOLOGIST,
    hospital: 'Square Hospital',
    location: 'Dhaka',
    experience: '22 Years',
    availability: 'Sat-Thu 4:00 PM - 9:00 PM',
    fee: '2000 BDT',
    image: 'https://picsum.photos/100/100?random=2',
    phone: '+880 1711-000002',
    rating: 4.7
  },
  {
    id: '3',
    name: 'Dr. Samia Ahmed',
    specialty: Specialty.DERMATOLOGIST,
    hospital: 'Evercare Hospital',
    location: 'Dhaka',
    experience: '12 Years',
    availability: 'Sun-Thu 11:00 AM - 3:00 PM',
    fee: '1500 BDT',
    image: 'https://picsum.photos/100/100?random=3',
    phone: '+880 1711-000003',
    rating: 4.8
  },
  {
    id: '4',
    name: 'Prof. Dr. Khan Abul Kalam',
    specialty: Specialty.GASTROENTEROLOGIST,
    hospital: 'Popular Diagnostic Center',
    location: 'Dhanmondi, Dhaka',
    experience: '28 Years',
    availability: 'Daily 6:00 PM - 10:00 PM',
    fee: '1800 BDT',
    image: 'https://picsum.photos/100/100?random=4',
    phone: '+880 1711-000004',
    rating: 4.6
  },
  {
    id: '5',
    name: 'Dr. Niaz Ahmed',
    specialty: Specialty.GENERAL_PHYSICIAN,
    hospital: 'Dhaka Medical College',
    location: 'Dhaka',
    experience: '8 Years',
    availability: 'Mon-Fri 9:00 AM - 1:00 PM',
    fee: '800 BDT',
    image: 'https://picsum.photos/100/100?random=5',
    phone: '+880 1711-000005',
    rating: 4.5
  },
  {
    id: '6',
    name: 'Dr. Farhana Islam',
    specialty: Specialty.PEDIATRICIAN,
    hospital: 'United Hospital',
    location: 'Gulshan, Dhaka',
    experience: '15 Years',
    availability: 'Sat-Thu 10:00 AM - 1:00 PM',
    fee: '1600 BDT',
    image: 'https://picsum.photos/100/100?random=6',
    phone: '+880 1711-000006',
    rating: 4.9
  },
  {
    id: '7',
    name: 'Prof. Dr. Quazi Deen Mohammad',
    specialty: Specialty.NEUROLOGIST,
    hospital: 'SPRRC & NINS',
    location: 'Agargaon, Dhaka',
    experience: '40 Years',
    availability: 'Sat-Wed 5:00 PM - 8:00 PM',
    fee: '3000 BDT',
    image: 'https://picsum.photos/100/100?random=7',
    phone: '+880 1711-000007',
    rating: 5.0
  },
  {
    id: '8',
    name: 'Dr. Rashedul Hassan',
    specialty: Specialty.ORTHOPEDIC,
    hospital: 'Labaid Specialized Hospital',
    location: 'Dhanmondi, Dhaka',
    experience: '18 Years',
    availability: 'Sun-Thu 3:00 PM - 7:00 PM',
    fee: '1800 BDT',
    image: 'https://picsum.photos/100/100?random=8',
    phone: '+880 1711-000008',
    rating: 4.6
  }
];

export const SPECIALTY_DESCRIPTIONS: Record<Specialty, string> = {
  [Specialty.CARDIOLOGIST]: "Heart and cardiovascular system.",
  [Specialty.DERMATOLOGIST]: "Skin, hair, and nails.",
  [Specialty.GENERAL_PHYSICIAN]: "General health and common illnesses.",
  [Specialty.GASTROENTEROLOGIST]: "Digestive system and stomach issues.",
  [Specialty.NEUROLOGIST]: "Brain, spine, and nervous system.",
  [Specialty.ORTHOPEDIC]: "Bones, joints, and muscles.",
  [Specialty.PEDIATRICIAN]: "Medical care for infants, children, and adolescents.",
  [Specialty.GYNECOLOGIST]: "Female reproductive health.",
  [Specialty.ENT]: "Ear, Nose, and Throat conditions.",
  [Specialty.PSYCHIATRIST]: "Mental health and behavioral disorders."
};