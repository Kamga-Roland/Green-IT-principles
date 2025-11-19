import React from 'react';
import type { Principle } from '../types';

interface PrincipleCardProps {
  principle: Principle;
}

const PrincipleCard: React.FC<PrincipleCardProps> = ({ principle }) => {
  const impactColors = {
    high: 'bg-red-100 text-red-800 border-red-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    low: 'bg-green-100 text-green-800 border-green-300',
  };

  const categoryColors = {
    dev: 'border-green-500',
    devops: 'border-blue-500',
    cloud: 'border-sky-500',
    iac: 'border-purple-500',
    cybersec: 'border-red-500',
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 ${categoryColors[principle.category]} transform hover:-translate-y-1`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{principle.icon}</span>
          <h3 className="text-lg font-bold text-gray-800">{principle.title}</h3>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${
            impactColors[principle.impact]
          }`}
        >
          {principle.impact.toUpperCase()} IMPACT
        </span>
      </div>
      <p className="text-gray-600 leading-relaxed">{principle.description}</p>
    </div>
  );
};

export default PrincipleCard;
