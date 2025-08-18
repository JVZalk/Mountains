import { Link } from 'react-router-dom';
import type { Mountain } from '../types/mountain';

interface MountainCardProps {
  mountain: Mountain;
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Iniciante':
      return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    case 'Intermediária':
      return 'bg-amber-100 text-amber-800 border-amber-300';
    case 'Avançada':
      return 'bg-orange-100 text-orange-800 border-orange-300';
    case 'Extrema':
      return 'bg-red-100 text-red-800 border-red-300';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
};

const getDifficultyIcon = (difficulty: string) => {
  switch (difficulty) {
    case 'Iniciante': return '🌱';
    case 'Intermediária': return '🏃';
    case 'Avançada': return '🧗';
    case 'Extrema': return '⚡';
    default: return '⛰️';
  }
};

export const MountainCard = ({ mountain }: MountainCardProps) => {
  return (
    <Link to={`/mountains/${mountain.id}`}>
      <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        {/* Image Section */}
        <div className="relative h-56 overflow-hidden">
          {mountain.imageUrl ? (
            <img 
              src={mountain.imageUrl} 
              alt={mountain.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-400 via-stone-500 to-slate-600 group-hover:from-slate-500 group-hover:via-stone-600 group-hover:to-slate-700 transition-all duration-500"></div>
          )}
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80"></div>
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getDifficultyColor(mountain.difficulty)}`}>
              {getDifficultyIcon(mountain.difficulty)} {mountain.difficulty}
            </span>
            
            {mountain.permits && (
              <span className="px-3 py-1 bg-amber-500/90 text-white rounded-full text-sm font-medium">
                📋 Permissão
              </span>
            )}
          </div>
          
          {/* Altitude Badge */}
          <div className="absolute bottom-4 right-4">
            <span className="px-4 py-2 bg-white/90 text-slate-800 rounded-full font-bold">
              ⛰️ {mountain.altitude.toLocaleString('pt-BR')}m
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
            {mountain.name}
          </h3>
          
          <div className="flex items-center text-slate-600 mb-3">
            <span className="text-sm">📍</span>
            <span className="ml-1 text-sm">{mountain.country}</span>
            {mountain.state && (
              <>
                <span className="mx-1">•</span>
                <span className="text-sm">{mountain.state}</span>
              </>
            )}
          </div>

          {mountain.shortDescription && (
            <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
              {mountain.shortDescription}
            </p>
          )}

          {/* Additional Info */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-4">
              {mountain.bestSeason && (
                <span className="flex items-center">
                  🗓️ {mountain.bestSeason}
                </span>
              )}
              
              {mountain.uiaaGrade && (
                <span className="flex items-center">
                  🧗 {mountain.uiaaGrade}
                </span>
              )}
            </div>
            
            <span className="text-blue-600 group-hover:text-blue-800 font-medium">
              Ver detalhes →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};