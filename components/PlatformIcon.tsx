import React from 'react';
import { Facebook, Instagram, Youtube, Video, Twitter, Pin, AtSign, HelpCircle } from 'lucide-react';
import { Platform } from '../types';

interface PlatformIconProps {
  platform: Platform;
  className?: string;
}

export const PlatformIcon: React.FC<PlatformIconProps> = ({ platform, className = "w-5 h-5" }) => {
  switch (platform) {
    case Platform.FACEBOOK:
      return <Facebook className={`${className} text-blue-500`} />;
    case Platform.INSTAGRAM:
      return <Instagram className={`${className} text-pink-500`} />;
    case Platform.YOUTUBE:
      return <Youtube className={`${className} text-red-500`} />;
    case Platform.TIKTOK:
      return <Video className={`${className} text-slate-200`} />;
    case Platform.TWITTER:
      return <Twitter className={`${className} text-sky-400`} />;
    case Platform.PINTEREST:
      return <Pin className={`${className} text-red-600`} />;
    case Platform.THREADS:
      return <AtSign className={`${className} text-white`} />;
    default:
      return <HelpCircle className={`${className} text-gray-400`} />;
  }
};
