import React from 'react';
import type { Category } from '../types';

interface StatsProps {
  totalPrinciples: number;
  categories: Category[];
  selectedCategory: string | null;
}

const Stats: React.FC<StatsProps> = ({ totalPrinciples, categories, selectedCategory }) => {
  const selectedCategoryData = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">Total Principles</p>
            <p className="text-4xl font-bold mt-2">{totalPrinciples}</p>
          </div>
          <span className="text-5xl opacity-80">📚</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium">Categories</p>
            <p className="text-4xl font-bold mt-2">{categories.length}</p>
          </div>
          <span className="text-5xl opacity-80">🎯</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm font-medium">
              {selectedCategory ? selectedCategoryData?.name : 'Active View'}
            </p>
            <p className="text-4xl font-bold mt-2">
              {selectedCategory ? '🔍' : '✨'}
            </p>
          </div>
          <span className="text-5xl opacity-80">🌟</span>
        </div>
      </div>
    </div>
  );
};

export default Stats;
