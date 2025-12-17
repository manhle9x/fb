import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ResultCard } from './components/ResultCard';
import { PlatformSelector } from './components/PlatformSelector';
import { DownloadResult, Platform } from './types';
import { analyzeUrl } from './services/geminiService';
import { Link2, Loader2, ArrowRight, ShieldCheck, Zap, Smartphone } from 'lucide-react';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DownloadResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'ALL'>('ALL');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeUrl(url);
      setResult(data);
    } catch (err) {
      setError("Đã xảy ra lỗi khi xử lý liên kết. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.warn("Failed to read clipboard");
    }
  };

  const getPlaceholder = () => {
    switch (selectedPlatform) {
      case Platform.FACEBOOK: return "Dán liên kết Facebook (Video, Reel, Ảnh)...";
      case Platform.TIKTOK: return "Dán liên kết TikTok video...";
      case Platform.INSTAGRAM: return "Dán liên kết Instagram (Post, Story, Reel)...";
      case Platform.YOUTUBE: return "Dán liên kết YouTube video...";
      case Platform.TWITTER: return "Dán liên kết Twitter (X) video hoặc ảnh...";
      case Platform.PINTEREST: return "Dán liên kết Pinterest (Pin, Video, Image)...";
      case Platform.THREADS: return "Dán liên kết Threads post...";
      default: return "Dán liên kết video hoặc ảnh mạng xã hội...";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] overflow-x-hidden selection:bg-indigo-500/30">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />
      </div>

      <Header />

      <main className="flex-grow container mx-auto px-4 pt-16 pb-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6 animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Hỗ trợ AI Gemini 2.0 Flash
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Tải Video & Ảnh <br />
            <span className="gradient-text">Mạng Xã Hội</span>
          </h1>
          
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Hỗ trợ Facebook, TikTok, Instagram, YouTube, Twitter, Pinterest & Threads.
            Dán link để phân tích và tải xuống ngay lập tức.
          </p>

          <PlatformSelector 
            selected={selectedPlatform} 
            onSelect={setSelectedPlatform} 
          />

          <div className="w-full max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            
            <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-2 bg-slate-900 p-2 rounded-2xl border border-slate-700/50 shadow-2xl">
              <div className="flex-1 flex items-center relative">
                <div className="absolute left-4 text-slate-500">
                  <Link2 className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder={getPlaceholder()}
                  className="w-full bg-transparent text-white placeholder-slate-500 pl-12 pr-20 py-4 outline-none font-medium truncate"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
                <button 
                  type="button"
                  onClick={handlePaste}
                  className="absolute right-2 px-3 py-1 text-xs font-semibold text-slate-400 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Dán
                </button>
              </div>
              
              <button 
                type="submit"
                disabled={isLoading || !url}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 min-w-[140px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Xử lý...
                  </>
                ) : (
                  <>
                    Tải ngay
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm animate-in fade-in slide-in-from-top-2">
              {error}
            </div>
          )}
        </div>

        {result && <ResultCard data={result} onReset={() => { setResult(null); setUrl(''); }} />}

        {!result && (
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Tốc độ cao</h3>
              <p className="text-slate-400 text-sm">Hệ thống xử lý thông minh giúp link tải xuất hiện chỉ trong vài giây.</p>
            </div>
            
            <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">An toàn & Bảo mật</h3>
              <p className="text-slate-400 text-sm">Chúng tôi không lưu trữ video hay lịch sử tải xuống của bạn.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Đa nền tảng</h3>
              <p className="text-slate-400 text-sm">Hoạt động mượt mà trên mọi thiết bị: Mobile, Tablet và Desktop.</p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
