
import React from 'react';
import { AgentCategory } from '../types';

interface CategoryFilterProps {
  selectedCategory: AgentCategory | 'All';
  onSelectCategory: (category: AgentCategory | 'All') => void;
}

const categories = ['All', ...Object.values(AgentCategory)];

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category as AgentCategory | 'All')}
          className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 transform hover:scale-105
            ${selectedCategory === category
              ? 'bg-teal-600 text-white shadow-lg'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;