export enum Platform {
  FACEBOOK = 'Facebook',
  TIKTOK = 'TikTok',
  INSTAGRAM = 'Instagram',
  YOUTUBE = 'YouTube',
  TWITTER = 'Twitter',
  PINTEREST = 'Pinterest',
  THREADS = 'Threads',
  UNKNOWN = 'Unknown'
}

export enum MediaType {
  VIDEO = 'VIDEO',
  IMAGE = 'IMAGE',
  ALBUM = 'ALBUM'
}

export interface DownloadResult {
  id: string;
  originalUrl: string;
  platform: Platform;
  mediaType: MediaType;
  title: string;
  thumbnailUrl: string;
  downloadUrl?: string; // Đây là nơi chứa link tải trực tiếp từ máy chủ video
  fileSize?: string;
  quality?: string;
  timestamp: number;
}
