import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain } from 'lucide-react';
import MeetingInput from '../components/MeetingInput';
import LoadingOverlay from '../components/LoadingOverlay';
import { generateTasks } from '../services/api';

export default function Home() {
  const [notes, setNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGenerate = async (notesText) => {
    setIsGenerating(true);
    setError('');
    try {
      await generateTasks(notesText);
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
      className="flex-1 flex flex-col gap-8 items-center justify-center max-w-4xl mx-auto w-full py-6 relative"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[var(--color-brand-primary)]/10 blur-[100px] pointer-events-none z-0" />

      {/* Left Column: Title & Input */}
      <div className="flex-1 flex flex-col gap-6 w-full max-w-2xl relative z-10">
        <div className="text-center flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: 'spring' }}
            className="w-12 h-12 rounded-2xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 flex items-center justify-center text-[var(--color-brand-primary)] mb-4 shadow-sm"
          >
            <Brain size={22} className="animate-pulse" />
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-elegant uppercase text-[var(--color-brand-text)] mb-3 tracking-widest leading-tight">
            Resolving mind's trash <span className="text-[var(--color-brand-primary)] font-semibold">into structure</span>.
          </h2>
          <p className="text-[var(--color-brand-secondary)] text-sm max-w-md font-medium">
            Transform meeting transcripts or messy summaries into clean engineering backlogs in seconds.
          </p>
        </div>

        <MeetingInput 
          onGenerate={handleGenerate} 
          isGenerating={isGenerating} 
          notes={notes}
          setNotes={setNotes}
        />

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 bg-[var(--color-brand-danger)]/10 text-[var(--color-brand-danger)] rounded-2xl border border-[var(--color-brand-danger)]/25 text-center font-semibold text-xs shadow-sm"
          >
            {error}
          </motion.div>
        )}
      </div>

      {isGenerating && <LoadingOverlay />}
    </motion.div>
  );
}

