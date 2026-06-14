'use client';

import { useState } from 'react';
import { Download, Loader2, Link as LinkIcon, Clipboard } from 'lucide-react';
import { fetchTikTokVideo, TikTokResponse } from '../lib/api';
import { DownloadResult } from './DownloadResult';

export function DownloaderInput() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TikTokResponse['data'] | null>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error('Failed to read clipboard contents: ', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a valid TikTok URL');
      return;
    }

    // Basic URL validation
    if (!url.includes('tiktok.com')) {
      setError('Invalid URL. Please enter a TikTok video URL.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchTikTokVideo(url);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (result) {
    return <DownloadResult data={result} onReset={() => { setResult(null); setUrl(''); }} />;
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-pink-500 transition-colors">
          <LinkIcon size={24} />
        </div>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste TikTok video URL here..."
          className="w-full pl-12 pr-32 py-5 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-2xl text-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 dark:focus:border-pink-500 shadow-lg shadow-pink-500/5 transition-all"
        />
        <div className="absolute inset-y-2 right-2 flex gap-2">
          {url ? (
            <button
              type="button"
              onClick={() => setUrl('')}
              className="px-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              Clear
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePaste}
              className="px-3 text-gray-400 hover:text-pink-500 transition-colors hidden sm:flex items-center gap-1"
              title="Paste from clipboard"
            >
              <Clipboard size={18} />
              <span className="text-sm font-medium">Paste</span>
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !url}
            className="bg-pink-500 hover:bg-pink-600 disabled:bg-pink-400 text-white px-6 rounded-xl font-semibold flex items-center gap-2 transition-all active:scale-95 disabled:active:scale-100"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={24} />
            ) : (
              <>
                <Download size={20} className="hidden sm:block" />
                <span>Download</span>
              </>
            )}
          </button>
        </div>
      </form>
      
      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-center animate-in fade-in zoom-in duration-300">
          {error}
        </div>
      )}
      
      <p className="text-center text-sm text-gray-500 mt-4">
        By using this service you accept our Terms of Service.
      </p>
    </div>
  );
}
