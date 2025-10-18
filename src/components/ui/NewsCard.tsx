import React from 'react';
import { NewsArticle } from '../../types';
import { ExternalLink } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
  };

  return (
    <a 
      href={article.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="block p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors rounded-md -mx-4"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-800 text-lg">{article.title}</h3>
          <p className="text-gray-600 mt-1 text-sm">{article.summary}</p>
        </div>
        <ExternalLink className="h-5 w-5 text-gray-400 flex-shrink-0 ml-4 mt-1" />
      </div>
      <div className="mt-2 text-xs text-gray-500">
        <span>{article.source}</span> &middot; <span>{timeAgo(article.publishedAt)}</span>
      </div>
    </a>
  );
};
