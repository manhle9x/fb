import React from 'react';
import { DownloadCloud, Menu, Github } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <nav className="w-full py-4 px-6 flex justify-between items-center glass-card sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="bg-gradient-to-br from-indigo-500 to-pink-500 p-2 rounded-lg">
          <DownloadCloud className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight">Social<span className="text-indigo-400">Save</span></span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#" className="hover:text-white transition-colors">Trang chủ</a>
        <a href="#features" className="hover:text-white transition-colors">Tính năng</a>
        <a href="#supported" className="hover:text-white transition-colors">Nền tảng</a>
        <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden md:flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all border border-slate-700">
          <Github className="w-4 h-4" />
          <span>GitHub</span>
        </button>
        <button className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};