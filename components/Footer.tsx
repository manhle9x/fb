import React from 'react';
import { Twitter, Facebook, Instagram, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">SocialSave Pro</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Công cụ hỗ trợ tải video và hình ảnh chất lượng cao từ các nền tảng mạng xã hội phổ biến. Miễn phí, nhanh chóng và bảo mật.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Liên kết</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Điều khoản sử dụng</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Hướng dẫn</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Kết nối</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-900 text-center text-sm text-slate-600">
          © {new Date().getFullYear()} SocialSave Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
};