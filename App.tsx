import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, Clock, Star, Filter, X, Activity, Stethoscope, Plus } from 'lucide-react';
import { DOCTORS_DB } from './constants';
import { Doctor, Specialty, SymptomAnalysisResult } from './types';
import { analyzeSymptoms } from './services/geminiService';
import DoctorCard from './components/DoctorCard';
import VoiceInput from './components/VoiceInput';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | 'All'>('All');
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<SymptomAnalysisResult | null>(null);
  
  // Derived state for filtered doctors
  const filteredDoctors = DOCTORS_DB.filter(doctor => {
    const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doctor.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialty && matchesSearch;
  });

  const handleSymptomSearch = async (symptoms: string) => {
    if (!symptoms.trim()) return;
    
    setSearchQuery(''); // Clear name search if doing symptom search
    setIsProcessing(true);
    setAiAnalysis(null);

    try {
      const result = await analyzeSymptoms(symptoms);
      setAiAnalysis(result);
      setSelectedSpecialty(result.specialty);
    } catch (error) {
      console.error("AI Analysis failed", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const clearFilters = () => {
    setSelectedSpecialty('All');
    setAiAnalysis(null);
    setSearchQuery('');
  };

  const currentDate = new Date();
  const dateString = currentDate.toLocaleDateString('en-US', { day: 'numeric', month: 'long' });
  const dayString = currentDate.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="min-h-screen bg-cream font-sans text-dark flex justify-center">
      {/* Mobile-first Header Container */}
      <div className="w-full max-w-md bg-cream min-h-screen flex flex-col relative">
        
        {/* Top Header Section */}
        <div className="px-6 pt-10 pb-4">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-muted text-sm font-medium mb-1">Good Morning,</p>
              <h1 className="text-3xl font-bold text-dark tracking-tight">Aditya <span className="text-yellow-500">☀️</span></h1>
              <p className="text-xs text-muted mt-1">Have a great day!</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-surface border-2 border-white shadow-sm overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Search & Voice Bar - Rounded style */}
          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-14 py-4 bg-surface border-none rounded-[32px] text-dark placeholder:text-muted/60 focus:ring-2 focus:ring-dark/5 transition-all shadow-sm font-medium"
              placeholder="Search or describe symptoms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if(e.key === 'Enter') handleSymptomSearch(searchQuery);
              }}
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
              <VoiceInput 
                onTranscript={(text) => handleSymptomSearch(text)}
                isProcessing={isProcessing}
              />
            </div>
          </div>

          {/* Tabs / Filters - Black Pill Style */}
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
            <button
              onClick={() => setSelectedSpecialty('All')}
              className={`whitespace-nowrap px-6 py-3 rounded-full text-sm font-semibold transition-all border border-dark ${
                selectedSpecialty === 'All' 
                  ? 'bg-dark text-white' 
                  : 'bg-transparent text-dark hover:bg-dark/5'
              }`}
            >
              All
            </button>
            {Object.values(Specialty).map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`whitespace-nowrap px-6 py-3 rounded-full text-sm font-semibold transition-all border ${
                  selectedSpecialty === spec 
                    ? 'bg-dark text-white border-dark' 
                    : 'bg-transparent text-dark border-dark/20 hover:border-dark'
                }`}
              >
                {spec}
              </button>
            ))}
             <button className="whitespace-nowrap w-12 h-11 flex items-center justify-center rounded-full border border-dark/20 text-dark">
                <Plus className="w-5 h-5" />
             </button>
          </div>
        </div>

        {/* Date Display (Like the "Thursday 25 January" in reference) */}
        {!aiAnalysis && (
          <div className="px-6 mb-6 flex justify-between items-end">
            <div>
              <p className="text-dark font-medium">{dayString}</p>
              <h2 className="text-5xl font-bold text-dark tracking-tighter">{currentDate.getDate()}</h2>
              <p className="text-xl uppercase tracking-widest text-dark font-light">{currentDate.toLocaleDateString('en-US', { month: 'long' })}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-medium text-dark">08.00</p>
              <p className="text-muted text-sm">Dhaka, BD</p>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 px-4 pb-20 overflow-y-auto space-y-4">
          
          {/* AI Insight Card - Styled like the Red "You Have A Meeting" card */}
          {isProcessing && (
             <div className="w-full bg-dark p-6 rounded-[32px] text-white animate-pulse mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                  <div className="h-6 w-40 bg-white/20 rounded"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 w-full bg-white/10 rounded"></div>
                  <div className="h-4 w-3/4 bg-white/10 rounded"></div>
                </div>
             </div>
          )}

          {aiAnalysis && (
            <div className={`w-full p-6 rounded-[32px] text-white shadow-xl mb-6 relative overflow-hidden transition-all duration-500 ${
              aiAnalysis.severity === 'Emergency' ? 'bg-terracotta' :
              aiAnalysis.severity === 'High' ? 'bg-terracotta' :
              'bg-terracotta' // Using the specific red from reference
            }`}>
              <div className="flex justify-between items-start mb-8 relative z-10">
                 <div>
                    <h3 className="text-xl font-medium opacity-90">Diagnosis</h3>
                    <h2 className="text-2xl font-bold mt-1">Consult {aiAnalysis.specialty}</h2>
                 </div>
                 <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-medium">
                    10.45 AM
                 </div>
              </div>
              
              <p className="text-white/80 text-sm font-medium leading-relaxed mb-6 relative z-10 max-w-[90%]">
                 {aiAnalysis.reasoning}
              </p>

              <div className="flex items-center gap-2 relative z-10">
                 <MapPin className="w-4 h-4 text-white/70" />
                 <span className="text-sm font-medium text-white/90">Based on your symptoms</span>
                 <div className="flex -space-x-2 ml-auto">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-terracotta bg-slate-200 overflow-hidden">
                           <img src={`https://picsum.photos/100/100?random=${i+10}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                 </div>
              </div>
            </div>
          )}

          {/* Doctor Cards */}
          <div className="space-y-4">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor, idx) => (
                <DoctorCard key={doctor.id} doctor={doctor} index={idx} />
              ))
            ) : (
              <div className="text-center py-20 opacity-50">
                <Filter className="w-8 h-8 text-muted mx-auto mb-2" />
                <p className="text-muted font-medium">No doctors found.</p>
                <button onClick={clearFilters} className="mt-4 text-dark font-bold text-sm underline">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;