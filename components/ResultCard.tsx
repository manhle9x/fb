import React, { useState } from 'react';
import { Download, Share2, FileVideo, Image as ImageIcon, CheckCircle, Loader2 } from 'lucide-react';
import { DownloadResult, MediaType } from '../types';
import { PlatformIcon } from './PlatformIcon';

interface ResultCardProps {
  data: DownloadResult;
  onReset: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ data, onReset }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    if (!data.downloadUrl) return;
    
    setIsDownloading(true);
    
    // Logic tải file: Mở link trong tab mới hoặc kích hoạt download
    // Nếu là link trực tiếp, trình duyệt sẽ tự tải về.
    const link = document.createElement('a');
    link.href = data.downloadUrl;
    link.target = '_blank';
    link.setAttribute('download', `${data.title}.mp4`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Giả lập trạng thái tải xong sau 3s
    setTimeout(() => setIsDownloading(false), 3000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: data.title,
        url: data.originalUrl
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(data.originalUrl);
      alert("Đã sao chép link vào bộ nhớ tạm!");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass-card rounded-2xl overflow-hidden p-1">
        <div className="bg-slate-900/50 rounded-xl p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Thumbnail */}
            <div className="relative w-full md:w-1/3 aspect-video md:aspect-square rounded-lg overflow-hidden group">
              <img 
                src={data.thumbnailUrl} 
                alt={data.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlatformIcon platform={data.platform} className="w-12 h-12 text-white drop-shadow-lg" />
              </div>
              <div className="absolute bottom-2 right-2 bg-black/70 text-xs text-white px-2 py-1 rounded">
                {data.quality}
              </div>
            </div>

            {/* Content Info */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1">
                    <PlatformIcon platform={data.platform} className="w-3 h-3" />
                    {data.platform}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1">
                    {data.mediaType === MediaType.VIDEO ? <FileVideo className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {data.mediaType}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1 line-clamp-2 leading-snug">
                  {data.title}
                </h3>
                <p className="text-sm text-slate-400 mb-4">
                  Dung lượng: <span className="text-emerald-400 font-medium">{data.fileSize}</span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20 active:scale-95 disabled:opacity-70"
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Đang khởi tạo tải xuống...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Tải xuống thiết bị
                    </>
                  )}
                </button>
                <div className="flex gap-3">
                  <button 
                    onClick={handleShare}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                     <Share2 className="w-4 h-4" /> Chia sẻ
                  </button>
                  <button 
                    onClick={onReset}
                    className="flex-1 bg-transparent hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white py-2.5 px-4 rounded-xl text-sm font-medium transition-colors"
                  >
                    Tải link khác
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Success Banner */}
        <div className="bg-emerald-500/10 py-2 px-4 flex items-center justify-center gap-2 border-t border-emerald-500/20">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-medium text-emerald-400">Dữ liệu sẵn sàng để tải xuống</span>
        </div>
      </div>
    </div>
  );
};
