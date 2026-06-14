'use client';

import { useState } from 'react';
import { Music, Video, RefreshCw } from 'lucide-react';
import { TikTokResponse } from '../lib/api';

interface DownloadResultProps {
  data: TikTokResponse['data'];
  onReset: () => void;
}

export function DownloadResult({ data, onReset }: DownloadResultProps) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const previewUrl = data.play ? `/api/media?url=${encodeURIComponent(data.play)}` : '';

  const handleDownload = async (url: string, filename: string) => {
    try {
      const downloadUrl = `/api/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;
      window.location.href = downloadUrl;
    } catch (e) {
      console.error("Download failed", e);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 p-6 max-w-3xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3 flex-shrink-0">
          <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
            {!coverFailed && data.cover ? (
              <img
                src={data.cover}
                alt={data.title}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={() => setCoverFailed(true)}
              />
            ) : previewUrl ? (
              <video
                src={previewUrl}
                className="w-full h-full object-cover"
                controls
                muted
                playsInline
                preload="metadata"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-pink-50 dark:bg-pink-950/30">
                <Video className="text-pink-500" size={44} />
              </div>
            )}
          </div>
        </div>
        
        <div className="w-full md:w-2/3 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            {!avatarFailed && data.author.avatar ? (
              <img
                src={data.author.avatar}
                alt={data.author.nickname}
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800"
                onError={() => setAvatarFailed(true)}
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 dark:bg-pink-950 dark:text-pink-300 flex items-center justify-center font-bold">
                {(data.author.nickname || data.author.unique_id || 'T').charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">{data.author.nickname}</h3>
              <p className="text-sm text-gray-500">@{data.author.unique_id}</p>
            </div>
          </div>
          
          <p className="text-gray-700 dark:text-gray-300 mb-6 line-clamp-3">{data.title}</p>
          
          <div className="space-y-3 mt-auto">
            {data.play && (
              <button 
                onClick={() => handleDownload(data.play, `tiksaver-${data.id}-nowatermark.mp4`)}
                className="w-full flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white font-medium py-3 px-4 rounded-xl transition-colors"
              >
                <Video size={20} />
                Download Without Watermark
              </button>
            )}
            
            {data.hdplay && (
              <button 
                onClick={() => handleDownload(data.hdplay, `tiksaver-${data.id}-hd.mp4`)}
                className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-xl transition-colors"
              >
                <Video size={20} />
                Download HD Quality
              </button>
            )}
            
            {data.music && (
              <button 
                onClick={() => handleDownload(data.music, `tiksaver-${data.id}-audio.mp3`)}
                className="w-full flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-xl transition-colors"
              >
                <Music size={20} />
                Download MP3 Audio
              </button>
            )}

            <button 
              onClick={onReset}
              className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium py-3 px-4 rounded-xl transition-colors mt-2"
            >
              <RefreshCw size={20} />
              Download Another Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
