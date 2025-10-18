import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
        Indian Legal Services Portal
      </h1>
      <p className="mt-2 text-lg text-gray-600">
        Your all-in-one portal for e-Courts case status, cause lists, and legal news.
      </p>
    </header>
  );
};
