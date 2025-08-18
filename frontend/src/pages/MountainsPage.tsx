import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useMountains } from '../hooks/useMountains';
import { MountainCard } from '../components/MountainCard';
import { MountainFiltersComponent } from '../components/MountainFilters';
import { MountainStats } from '../components/MountainStats';
import { LoadingSpinner, LoadingCards, ErrorMessage } from '../components/LoadingStates';
import type { MountainFilters } from '../types/mountain';

export const MountainsPage = () => {
  const [filters, setFilters] = useState<MountainFilters>({});
  const [currentPage, setCurrentPage] = useState(1);
  const mountainsPerPage = 12;

  const { data: mountains = [], isLoading, error, refetch } = useMountains(filters);

  // Filter mountains by search term locally for better UX
  const filteredMountains = useMemo(() => {
    if (!filters.search) return mountains;
    
    const searchTerm = filters.search.toLowerCase();
    return mountains.filter(mountain => 
      mountain.name.toLowerCase().includes(searchTerm) ||
      mountain.country.toLowerCase().includes(searchTerm) ||
      mountain.state.toLowerCase().includes(searchTerm)
    );
  }, [mountains, filters.search]);

  // Pagination
  const totalPages = Math.ceil(filteredMountains.length / mountainsPerPage);
  const startIndex = (currentPage - 1) * mountainsPerPage;
  const paginatedMountains = filteredMountains.slice(startIndex, startIndex + mountainsPerPage);

  // Get unique countries for filter dropdown
  const countriesList = useMemo(() => {
    const countries = new Set(mountains.map(mountain => mountain.country));
    return Array.from(countries).sort();
  }, [mountains]);

  const handleFiltersChange = (newFilters: MountainFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header/Navigation */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <span className="text-3xl">⛰️</span>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-700 to-stone-600 bg-clip-text text-transparent">
                Explorer de Montanhas
              </h1>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-6">
              <Link 
                to="/mountains" 
                className="text-slate-600 hover:text-slate-900 font-medium transition-colors"
              >
                Montanhas
              </Link>
              <button className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
                Sobre
              </button>
              <button className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
                Contato
              </button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            🏔️ Explorador de Montanhas
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubra as montanhas mais incríveis do mundo. Explore altitudes, dificuldades e 
            encontre sua próxima aventura.
          </p>
        </div>

        {/* Filters */}
        <MountainFiltersComponent
          filters={filters}
          onFiltersChange={handleFiltersChange}
          countriesList={countriesList}
        />

        {/* Loading State */}
        {isLoading && (
          <>
            <div className="mb-8">
              <LoadingSpinner />
            </div>
            <LoadingCards />
          </>
        )}

        {/* Error State */}
        {error && (
          <ErrorMessage
            message="Não foi possível carregar as montanhas. Verifique sua conexão e tente novamente."
            onRetry={() => refetch()}
          />
        )}

        {/* Content */}
        {!isLoading && !error && (
          <>
            {/* Stats */}
            <MountainStats mountains={filteredMountains} />

            {/* Results Count */}
            {filteredMountains.length > 0 && (
              <div className="mb-6">
                <p className="text-gray-600 text-center">
                  Mostrando {startIndex + 1}-{Math.min(startIndex + mountainsPerPage, filteredMountains.length)} de {filteredMountains.length} montanhas
                  {filters.search && (
                    <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      Busca: "{filters.search}"
                    </span>
                  )}
                </p>
              </div>
            )}

            {/* Mountains Grid */}
            {paginatedMountains.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {paginatedMountains.map((mountain) => (
                    <MountainCard
                      key={mountain.id}
                      mountain={mountain}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center space-x-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                      ← Anterior
                    </button>
                    
                    <div className="flex space-x-1">
                      {Array.from({ length: totalPages }, (_, index) => {
                        const page = index + 1;
                        const isCurrentPage = page === currentPage;
                        
                        // Show first page, last page, current page, and pages around current
                        const shouldShow = page === 1 || 
                                         page === totalPages || 
                                         Math.abs(page - currentPage) <= 1;
                        
                        if (!shouldShow) {
                          // Show ellipsis for gaps
                          if (page === 2 && currentPage > 4) {
                            return <span key={page} className="px-2 py-2 text-gray-500">...</span>;
                          }
                          if (page === totalPages - 1 && currentPage < totalPages - 3) {
                            return <span key={page} className="px-2 py-2 text-gray-500">...</span>;
                          }
                          return null;
                        }
                        
                        return (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-4 py-2 rounded-lg transition-colors ${
                              isCurrentPage
                                ? 'bg-blue-500 text-white'
                                : 'border border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      })}
                    </div>
                    
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                      Próxima →
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Nenhuma montanha encontrada
                </h3>
                <p className="text-gray-500">
                  Tente ajustar os filtros de busca para encontrar mais resultados.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
