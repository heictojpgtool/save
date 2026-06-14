import { ReactNode } from 'react';

interface PageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  lastUpdated?: string;
}

export function PageLayout({ title, children, lastUpdated }: PageLayoutProps) {
  return (
    <div className="bg-white dark:bg-gray-950 py-16 min-h-[70vh]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto prose dark:prose-invert prose-pink">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">{title}</h1>
          {lastUpdated && (
            <p className="text-gray-500 dark:text-gray-400 mb-8 italic">Last Updated: {lastUpdated}</p>
          )}
          <div className="text-gray-700 dark:text-gray-300 space-y-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
