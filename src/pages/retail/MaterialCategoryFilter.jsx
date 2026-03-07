import React from 'react';
import { Box, Lightbulb, Wrench, Users, Palette } from 'lucide-react';

const MaterialCategoryFilter = ({ selected, onChange }) => {
  const categories = [
    { value: 'ALL', label: 'All Categories', icon: Box, color: 'bg-gray-600' },
    { value: 'SHEET', label: 'Sheet Materials', icon: Box, color: 'bg-blue-600' },
    { value: 'LIGHTING', label: 'Lighting', icon: Lightbulb, color: 'bg-yellow-600' },
    { value: 'HARDWARE', label: 'Hardware', icon: Wrench, color: 'bg-gray-700' },
    { value: 'LABOR', label: 'Labor', icon: Users, color: 'bg-green-600' },
    { value: 'FINISHING', label: 'Finishing', icon: Palette, color: 'bg-purple-600' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selected === cat.value;
          
          return (
            <button
              key={cat.value}
              onClick={() => onChange(cat.value)}
              className={`inline-flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
                isSelected
                  ? `${cat.color} text-white shadow-lg`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MaterialCategoryFilter;  