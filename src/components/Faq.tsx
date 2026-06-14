'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FaqItem({ question, answer, isOpen, onClick }: FaqItemProps) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-800 last:border-0">
      <button
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
        onClick={onClick}
      >
        <span className="text-lg font-semibold text-gray-900 dark:text-white pr-4">{question}</span>
        <ChevronDown 
          className={cn("flex-shrink-0 text-gray-500 transition-transform duration-200", isOpen && "rotate-180")} 
          size={24} 
        />
      </button>
      <div 
        className={cn(
          "overflow-hidden transition-all duration-300",
          isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      question: "What is a TikTok Downloader?",
      answer: "A TikTok downloader is an online tool that allows you to save videos from TikTok to your device (mobile, PC, or tablet) without the watermark. It helps you keep your favorite videos offline in high quality."
    },
    {
      question: "Is it free to download TikTok videos?",
      answer: "Yes, TikSaver is 100% free to use. You can download as many videos as you want without paying any fees or creating an account."
    },
    {
      question: "Can I download TikTok videos without watermark?",
      answer: "Absolutely! Our tool specifically removes the TikTok watermark, logo, and creator ID from the video, giving you a clean, high-quality MP4 file."
    },
    {
      question: "How do I download TikTok audio (MP3)?",
      answer: "When you paste a TikTok link and click Download, you'll see an option to 'Download MP3 Audio'. Click that button to save just the sound or music from the video."
    },
    {
      question: "Where are the downloaded videos saved?",
      answer: "By default, videos are saved in your browser's default 'Downloads' folder. On mobile devices, they will usually appear in your Gallery or Files app."
    },
    {
      question: "Is it legal to download TikTok videos?",
      answer: "Yes, downloading videos for personal, offline viewing is generally acceptable. However, you should not re-upload or use someone else's copyrighted content for commercial purposes without their permission."
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 dark:text-gray-400">Everything you need to know about downloading TikTok videos.</p>
        </div>
        
        <div className="max-w-3xl mx-auto bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 md:p-8 border border-gray-100 dark:border-gray-800">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
