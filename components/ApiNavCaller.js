"use client";

import React, { useEffect, useState } from 'react';

const ApiNavCaller = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const mockNews = [
      {
        title: 'title',
        urlToImage: 'https://via.placeholder.com/150',
        description: '..........',
      },
      {
        title: 'title',
        urlToImage: 'https://via.placeholder.com/150',
        description: '.................',
      },
      {
        title: 'title',
        urlToImage: 'https://via.placeholder.com/150',
        description: '..................',
      },
    ];

    setTimeout(() => {
      setNews(mockNews);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="main-container">
      <div className="news-section">
        {news.map((article, index) => (
          <div key={index} className="news-article">
            <h2>{article.title}</h2>
            <img src={article.urlToImage} alt={article.title} />
            <p>{article.description}</p>
          </div>
        ))}
      </div>
      <div className="stock-section">
        <div className="Tech stock-graph">
          <p>Stock Market Graph</p>
        </div>
      </div>
    </div>
  );
};

export default ApiNavCaller;

