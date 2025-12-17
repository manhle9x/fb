import React from 'react';
import { LayoutGrid, Facebook, Instagram, Youtube, Video, Twitter, Pin, AtSign } from 'lucide-react';
import { Platform } from '../types';

interface PlatformSelectorProps {
  selected: Platform | 'ALL';
  onSelect: (platform: Platform | 'ALL') => void;
}

export const PlatformSelector: React.FC<PlatformSelectorProps> = ({ selected, onSelect }) => {
  const platforms = [
    { id: 'ALL', label: 'Tất cả', icon: LayoutGrid, color: 'text-indigo-400', activeBorder: 'border-indigo-500' },
    { id: Platform.FACEBOOK, label: 'Facebook', icon: Facebook, color: 'text-blue-500', activeBorder: 'border-blue-500' },
    { id: Platform.TIKTOK, label: 'TikTok', icon: Video, color: 'text-slate-200', activeBorder: 'border-slate-400' },
    { id: Platform.INSTAGRAM, label: 'Instagram', icon: Instagram, color: 'text-pink-500', activeBorder: 'border-pink-500' },
    { id: Platform.TWITTER, label: 'Twitter', icon: Twitter, color: 'text-sky-400', activeBorder: 'border-sky-400' },
    { id: Platform.THREADS, label: 'Threads', icon: AtSign, color: 'text-slate-100', activeBorder: 'border-slate-100' },
    { id: Platform.PINTEREST, label: 'Pinterest', icon: Pin, color: 'text-red-600', activeBorder: 'border-red-600' },
    { id: Platform.YOUTUBE, label: 'YouTube', icon: Youtube, color: 'text-red-500', activeBorder: 'border-red-500' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-4xl mx-auto">
      {platforms.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelect(p.id as Platform | 'ALL')}
          className={`
            group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300
            ${selected === p.id 
              ? `bg-slate-800 ${p.activeBorder} shadow-[0_0_15px_rgba(0,0,0,0.3)] scale-105` 
              : 'bg-slate-900/40 border-slate-700/50 hover:bg-slate-800 hover:border-slate-600'
            }
          `}
        >
          <p.icon 
            className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${p.color}`} 
          />
          <span className={`text-xs sm:text-sm font-medium ${selected === p.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
            {p.label}
          </span>
        </button>
      ))}
    </div>
  );
};
