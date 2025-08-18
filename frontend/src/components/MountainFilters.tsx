import { useState } from 'react';
import type { MountainFilters, DifficultyLevel } from '../types/mountain';

interface MountainFiltersProps {
  filters: MountainFilters;
  onFiltersChange: (filters: MountainFilters) => void;
  countriesList: string[];
}

const difficultyOptions: DifficultyLevel[] = ['Iniciante', 'Intermediária', 'Avançada', 'Extrema'];

export const MountainFiltersComponent = ({ 
  filters, 
  onFiltersChange, 
  countriesList 
}: MountainFiltersProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSearchChange = (search: string) => {
    onFiltersChange({ ...filters, search });
  };

  const handleCountryChange = (country: string) => {
    onFiltersChange({ 
      ...filters, 
      country: country === 'all' ? undefined : country 
    });
  };

  const handleDifficultyChange = (difficulty: string) => {
    onFiltersChange({ 
      ...filters, 
      difficulty: difficulty === 'all' ? undefined : difficulty 
    });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = filters.country || filters.difficulty || filters.search;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          🔍 Explorar Montanhas
        </h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="lg:hidden px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          {isExpanded ? 'Ocultar' : 'Filtros'}
        </button>
      </div>

      <div className={`space-y-4 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🔎 Buscar por nome
          </label>
          <input
            type="text"
            placeholder="Digite o nome da montanha..."
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Country Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🌍 País
            </label>
            <select
              value={filters.country || 'all'}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="all">Todos os países</option>
              {countriesList.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ⛰️ Dificuldade
            </label>
            <select
              value={filters.difficulty || 'all'}
              onChange={(e) => handleDifficultyChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="all">Todas as dificuldades</option>
              {difficultyOptions.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <div className="flex justify-end">
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-2"
            >
              <span>🗑️</span>
              <span>Limpar filtros</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
