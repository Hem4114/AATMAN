import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, PlusCircle, LayoutGrid, User } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Sidebar() {
  return (
    <aside className="h-screen w-20 sticky top-0 left-0 bg-[var(--color-brand-card)] backdrop-blur-md border-r border-[var(--color-brand-border)] flex flex-col justify-between items-center py-6 px-2 z-40">
      {/* Top Section: Brand Logo */}
      <div className="flex flex-col gap-8 items-center w-full">
        <NavLink to="/" className="w-12 h-12 rounded-2xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 flex items-center justify-center text-[var(--color-brand-primary)] shadow-sm hover:scale-105 transition-transform duration-300">
          <Brain size={20} className="animate-pulse" />
        </NavLink>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-4 w-full items-center">
          <NavLink
            to="/"
            title="New Sprint"
            className={({ isActive }) =>
              `w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? 'bg-[var(--color-brand-primary)] text-white shadow-md shadow-[var(--color-brand-primary)]/10'
                  : 'text-[var(--color-brand-secondary)] hover:bg-[var(--color-brand-border)]/40 hover:text-[var(--color-brand-text)]'
              }`
            }
          >
            <PlusCircle size={22} />
          </NavLink>

          <NavLink
            to="/tasks"
            title="Tasks Board"
            className={({ isActive }) =>
              `w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? 'bg-[var(--color-brand-primary)] text-white shadow-md shadow-[var(--color-brand-primary)]/10'
                  : 'text-[var(--color-brand-secondary)] hover:bg-[var(--color-brand-border)]/40 hover:text-[var(--color-brand-text)]'
              }`
            }
          >
            <LayoutGrid size={22} />
          </NavLink>
        </nav>
      </div>

      {/* Bottom Section: Theme & Profile */}
      <div className="flex flex-col gap-6 items-center w-full">
        {/* Simple compact vertical theme toggle block */}
        <ThemeToggle />

        {/* Profile Avatar (as seen in the screenshot bottom-left) */}
        <div className="w-10 h-10 rounded-full bg-[var(--color-brand-primary)] text-white font-bold text-sm border-2 border-[var(--color-brand-border)] flex items-center justify-center shadow-md relative overflow-hidden group cursor-pointer hover:scale-105 transition-transform">
          <span>HB</span>
          {/* Subtle online indicator dot */}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
        </div>
      </div>
    </aside>
  );
}
