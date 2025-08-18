import { useParams, useNavigate } from 'react-router-dom';
import { useMountain } from '../hooks/useMountains';
import { LoadingSpinner, ErrorMessage } from '../components/LoadingStates';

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

export const MountainDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: mountain, isLoading, error } = useMountain(id!);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-stone-100">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !mountain) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-stone-100 p-8">
        <ErrorMessage message="Montanha não encontrada" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-stone-100">
      {/* Back Button - Fixed at top */}
      <div className="relative z-20 p-6">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-white/90 backdrop-blur-sm text-slate-800 rounded-xl hover:bg-white shadow-lg transition-all flex items-center font-medium"
        >
          ← Voltar
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden -mt-20">
        {mountain.imageUrl ? (
          <img 
            src={mountain.imageUrl} 
            alt={mountain.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-400 via-stone-500 to-slate-600"></div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 pb-16">            
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                {mountain.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-slate-800 rounded-full font-bold text-lg">
                  ⛰️ {mountain.altitude.toLocaleString('pt-BR')}m
                </span>
                
                <span className={`px-4 py-2 rounded-full font-semibold border backdrop-blur-sm ${getDifficultyColor(mountain.difficulty)}`}>
                  {getDifficultyIcon(mountain.difficulty)} {mountain.difficulty}
                </span>

                {mountain.permits && (
                  <span className="px-4 py-2 bg-amber-500/90 backdrop-blur-sm text-white rounded-full font-medium">
                    📋 Permissão Necessária
                  </span>
                )}
              </div>
              
              <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
                {mountain.shortDescription}
              </p>
              
              <div className="flex items-center text-white/80 mt-4">
                <span className="text-lg">📍</span>
                <span className="ml-2 text-lg">{mountain.country}</span>
                {mountain.state && (
                  <>
                    <span className="mx-2">•</span>
                    <span className="text-lg">{mountain.state}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Description */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
              📖 Sobre a Montanha
            </h2>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <p className="text-slate-700 leading-relaxed text-lg">
                {mountain.description}
              </p>
            </div>
          </section>

          {/* Quick Info Grid */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
              ⚡ Informações Rápidas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mountain.bestSeason && (
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🗓️</span>
                    <h3 className="font-semibold text-slate-900">Melhor Época</h3>
                  </div>
                  <p className="text-slate-600">{mountain.bestSeason}</p>
                </div>
              )}

              {mountain.climbingDuration && (
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">⏱️</span>
                    <h3 className="font-semibold text-slate-900">Duração</h3>
                  </div>
                  <p className="text-slate-600">{mountain.climbingDuration}</p>
                </div>
              )}

              {mountain.uiaaGrade && (
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🧗</span>
                    <h3 className="font-semibold text-slate-900">Grau UIAA</h3>
                  </div>
                  <p className="text-slate-600">{mountain.uiaaGrade}</p>
                </div>
              )}

              {mountain.prominence && (
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">📏</span>
                    <h3 className="font-semibold text-slate-900">Proeminência</h3>
                  </div>
                  <p className="text-slate-600">{mountain.prominence.toLocaleString('pt-BR')}m</p>
                </div>
              )}

              {mountain.rockType && (
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🪨</span>
                    <h3 className="font-semibold text-slate-900">Tipo de Rocha</h3>
                  </div>
                  <p className="text-slate-600">{mountain.rockType}</p>
                </div>
              )}

              {mountain.firstAscent && (
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🏆</span>
                    <h3 className="font-semibold text-slate-900">Primeira Ascensão</h3>
                  </div>
                  <p className="text-slate-600">{mountain.firstAscent}</p>
                </div>
              )}
            </div>
          </section>

          {/* Detailed Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Logistics */}
            {mountain.logistics && (
              <section className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  🎒 Logística
                </h3>
                <p className="text-slate-700 leading-relaxed">{mountain.logistics}</p>
                
                {mountain.basecamp && (
                  <div className="mt-4 p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-semibold text-slate-900 mb-2">Campo Base:</h4>
                    <p className="text-slate-600">{mountain.basecamp}</p>
                  </div>
                )}
              </section>
            )}

            {/* Weather Conditions */}
            {mountain.weatherConditions && (
              <section className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  🌤️ Condições Climáticas
                </h3>
                <p className="text-slate-700 leading-relaxed">{mountain.weatherConditions}</p>
              </section>
            )}

            {/* Culture */}
            {mountain.culture && (
              <section className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  🏛️ Cultura e Significado
                </h3>
                <p className="text-slate-700 leading-relaxed">{mountain.culture}</p>
              </section>
            )}

            {/* Historical Facts */}
            {mountain.historicalFacts && (
              <section className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  📚 Fatos Históricos
                </h3>
                <p className="text-slate-700 leading-relaxed">{mountain.historicalFacts}</p>
              </section>
            )}
          </div>

          {/* Accommodation */}
          {mountain.accommodation && (
            <section className="mt-8 bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                🏨 Hospedagem e Acomodação
              </h3>
              <p className="text-slate-700 leading-relaxed">{mountain.accommodation}</p>
            </section>
          )}

          {/* Location */}
          {mountain.latitude && mountain.longitude && (
            <section className="mt-8 bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                🗺️ Localização
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-600">
                    <strong>Latitude:</strong> {mountain.latitude.toFixed(4)}°
                  </p>
                  <p className="text-slate-600">
                    <strong>Longitude:</strong> {mountain.longitude.toFixed(4)}°
                  </p>
                </div>
                <div className="text-right">
                  <a
                    href={`https://www.google.com/maps?q=${mountain.latitude},${mountain.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    🗺️ Ver no Google Maps
                  </a>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
