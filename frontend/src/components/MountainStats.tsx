import type { Mountain } from '../types/mountain';

interface MountainStatsProps {
  mountains: Mountain[];
}

export const MountainStats = ({ mountains }: MountainStatsProps) => {
  const totalMountains = mountains.length;
  
  const highestMountain = mountains.reduce(
    (highest, current) => current.altitude > highest.altitude ? current : highest,
    mountains[0] || { altitude: 0, name: '' }
  );

  const averageAltitude = mountains.length > 0 
    ? Math.round(mountains.reduce((sum, mountain) => sum + mountain.altitude, 0) / mountains.length)
    : 0;

  const difficultyStats = mountains.reduce((stats, mountain) => {
    stats[mountain.difficulty] = (stats[mountain.difficulty] || 0) + 1;
    return stats;
  }, {} as Record<string, number>);

  const countriesCount = new Set(mountains.map(m => m.country)).size;

  const stats = [
    {
      icon: '🏔️',
      label: 'Total de Montanhas',
      value: totalMountains.toLocaleString('pt-BR'),
      color: 'bg-blue-500'
    },
    {
      icon: '⛰️',
      label: 'Mais Alta',
      value: `${highestMountain.altitude?.toLocaleString('pt-BR')}m`,
      subtitle: highestMountain.name,
      color: 'bg-green-500'
    },
    {
      icon: '📊',
      label: 'Altitude Média',
      value: `${averageAltitude.toLocaleString('pt-BR')}m`,
      color: 'bg-purple-500'
    },
    {
      icon: '🌍',
      label: 'Países',
      value: countriesCount.toString(),
      color: 'bg-orange-500'
    }
  ];

  if (totalMountains === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8 text-center">
        <div className="text-6xl mb-4">🏔️</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Nenhuma montanha encontrada
        </h3>
        <p className="text-gray-500">
          Tente ajustar os filtros para ver mais resultados
        </p>
      </div>
    );
  }

  return (
    <div className="mb-8">
      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                {stat.subtitle && (
                  <p className="text-xs text-gray-500 mt-1 truncate">{stat.subtitle}</p>
                )}
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Difficulty Distribution */}
      {Object.keys(difficultyStats).length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            📈 Distribuição por Dificuldade
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(difficultyStats).map(([difficulty, count]) => {
              const percentage = Math.round((count / totalMountains) * 100);
              const colorMap = {
                'Iniciante': 'bg-green-100 text-green-800 border-green-200',
                'Intermediária': 'bg-yellow-100 text-yellow-800 border-yellow-200',
                'Avançada': 'bg-orange-100 text-orange-800 border-orange-200',
                'Extrema': 'bg-red-100 text-red-800 border-red-200'
              };
              
              return (
                <div key={difficulty} className={`p-3 rounded-lg border ${colorMap[difficulty as keyof typeof colorMap] || 'bg-gray-100 text-gray-800'}`}>
                  <p className="font-medium text-sm">{difficulty}</p>
                  <p className="text-lg font-bold">{count}</p>
                  <p className="text-xs opacity-75">{percentage}%</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
