import React from 'react';
import { Doctor } from '../types';
import { MapPin, Clock, Star, Plus } from 'lucide-react';

interface DoctorCardProps {
  doctor: Doctor;
  index: number;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, index }) => {
  // Alternate card styles based on index to create visual rhythm similar to the reference
  // 0: Dark (Like the Sat 27 Jan card), Others: Periwinkle or Green or Surface
  
  const isFeatured = index === 0;
  
  // Style config
  const bgClass = isFeatured ? 'bg-dark text-white' : 'bg-periwinkle text-white';
  const subTextClass = isFeatured ? 'text-gray-400' : 'text-white/80';
  const iconBgClass = isFeatured ? 'bg-gray-800' : 'bg-white/20';

  // For valid variety let's stick to a clean layout:
  // Use Periwinkle for some, Sage for others, or just surface colors.
  // The reference uses: Dark, Terracotta, Periwinkle, Sage.
  
  const colors = [
    'bg-dark text-white',      // 1st
    'bg-sage text-dark',       // 2nd
    'bg-surface text-dark',    // 3rd
    'bg-periwinkle text-white' // 4th
  ];
  
  const theme = colors[index % colors.length];
  const isDarkText = theme.includes('text-dark');

  return (
    <div className={`group p-5 rounded-[32px] shadow-sm relative overflow-hidden transition-all hover:scale-[1.02] ${theme}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col">
            <span className={`text-xs font-bold uppercase tracking-widest mb-1 ${isDarkText ? 'text-muted' : 'text-white/60'}`}>
                {doctor.specialty}
            </span>
            <h3 className="text-xl font-bold leading-tight max-w-[80%]">
                {doctor.name}
            </h3>
        </div>
        <div className={`w-12 h-12 rounded-full overflow-hidden border-2 ${isDarkText ? 'border-white' : 'border-white/20'}`}>
            <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="flex items-end justify-between mt-6">
         <div className="space-y-1">
            <div className="flex items-center gap-2">
                <MapPin className={`w-4 h-4 ${isDarkText ? 'text-muted' : 'text-white/70'}`} />
                <span className={`text-sm font-medium ${isDarkText ? 'text-dark' : 'text-white'}`}>{doctor.location}</span>
            </div>
            <div className="flex items-center gap-2">
                <Clock className={`w-4 h-4 ${isDarkText ? 'text-muted' : 'text-white/70'}`} />
                <span className={`text-xs font-medium ${isDarkText ? 'text-muted' : 'text-white/80'}`}>{doctor.availability}</span>
            </div>
         </div>
         
         <button className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
             isDarkText 
                ? 'border-dark/10 hover:bg-dark hover:text-white' 
                : 'border-white/30 hover:bg-white hover:text-dark'
         }`}>
            <Plus className="w-5 h-5" />
         </button>
      </div>
    </div>
  );
};

export default DoctorCard;