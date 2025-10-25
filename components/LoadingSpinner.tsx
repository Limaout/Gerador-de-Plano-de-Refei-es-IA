
import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center my-12">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    <p className="mt-4 text-gray-600 font-medium">A IA está preparando seu plano...</p>
    <p className="mt-1 text-sm text-gray-500">Isso pode levar alguns segundos.</p>
  </div>
);
