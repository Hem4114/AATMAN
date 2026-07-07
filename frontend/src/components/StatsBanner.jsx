import { motion } from 'framer-motion';
import { ClipboardList, Clock, Loader2, CheckCircle2 } from 'lucide-react';

export default function StatsBanner({ tasks }) {
  const total = tasks.length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const inProgress = tasks.filter(t => t.status === 'In Progress').length;
  const completed = tasks.filter(t => t.status === 'Completed').length;

  const cardData = [
    {
      title: 'Total Tasks',
      value: total,
      icon: <ClipboardList size={20} />,
      color: 'text-[var(--color-brand-primary)] bg-[var(--color-brand-primary)]/10 border-[var(--color-brand-primary)]/10',
    },
    {
      title: 'Pending',
      value: pending,
      icon: <Clock size={20} />,
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/10',
    },
    {
      title: 'In Progress',
      value: inProgress,
      icon: <Loader2 size={20} className="animate-spin" style={{ animationDuration: '3s' }} />,
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/10',
    },
    {
      title: 'Completed',
      value: completed,
      icon: <CheckCircle2 size={20} />,
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full mb-6">
      {cardData.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' }}
          whileHover={{ y: -2 }}
          className="glass-card rounded-2xl p-4 flex items-center justify-between border"
        >
          <div className="flex flex-col gap-1">
            <span className="text-[var(--color-brand-secondary)] text-xs font-semibold uppercase tracking-wider">
              {card.title}
            </span>
            <span className="text-2xl font-bold text-[var(--color-brand-text)] font-sans">
              {card.value}
            </span>
          </div>
          <div className={`p-3 rounded-xl border flex items-center justify-center ${card.color}`}>
            {card.icon}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
