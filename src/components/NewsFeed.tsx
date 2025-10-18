import React, { useState, useEffect } from 'react';
import { NewsArticle } from '../types';
import * as apiService from '../services/apiService';
import { Card } from './ui/Card';
import { NewsCard } from './ui/NewsCard';
import { Loader2, Newspaper } from 'lucide-react';

export const NewsFeed: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      const fetchedArticles = await apiService.getNewsArticles();
      setArticles(fetchedArticles);
      setIsLoading(false);
    };
    fetchArticles();
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-12">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
          <p className="mt-4 text-gray-600">Fetching latest news...</p>
        </div>
      );
    }

    if (articles.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-12">
          <Newspaper className="h-10 w-10 text-gray-400" />
          <p className="mt-4 text-gray-600">No news articles available at the moment.</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {articles.map(article => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Latest News</h2>
      <Card>
        {renderContent()}
      </Card>
    </div>
  );
};
