import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, Layers } from 'lucide-react';
import MeetingInput from '../components/MeetingInput';
import LoadingOverlay from '../components/LoadingOverlay';
import { generateTasks } from '../services/api';

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGenerate = async (notes) => {
    setIsGenerating(true);
    setError('');
    try {
      await generateTasks(notes);
      navigate('/tasks');
    } catch (err) {
      console.error('Failed to generate tasks:', err);
      setError('Failed to generate tasks. Please ensure the backend is running and Gemini API key is set.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full py-6 relative"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[var(--color-brand-primary)]/10 blur-[90px] pointer-events-none z-0" />
      
      <div className="text-center mb-10 relative z-10 flex flex-col items-center">
        {/* Animated Feature Icon */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: 'spring' }}
          className="w-16 h-16 rounded-3xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 flex items-center justify-center text-[var(--color-brand-primary)] mb-6 shadow-sm shadow-[var(--color-brand-primary)]/5"
        >
          <Sparkles size={28} className="animate-pulse" />
        </motion.div>
        
        <h2 className="text-4xl sm:text-5xl font-elegant uppercase text-[var(--color-brand-text)] mb-4 tracking-widest leading-tight">
          STRUCTURE <span className="text-[var(--color-brand-primary)]">THE CHAOS</span>.
        </h2>
        <p className="text-[var(--color-brand-secondary)] text-lg max-w-lg font-medium">
          Transform unstructured meeting conversations into clear, actionable sprint tasks instantly.
        </p>
      </div>

      <div className="w-full relative z-10">
        <MeetingInput onGenerate={handleGenerate} isGenerating={isGenerating} />
      </div>
      
      {error && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 p-4 bg-[var(--color-brand-danger)]/10 text-[var(--color-brand-danger)] rounded-2xl border border-[var(--color-brand-danger)]/25 w-full max-w-3xl text-center font-semibold text-sm shadow-sm relative z-10"
        >
          {error}
        </motion.div>
      )}
      
      {isGenerating && <LoadingOverlay />}
    </motion.div>
  );
}
