export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-64">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">🏔️</span>
        </div>
      </div>
    </div>
  );
};

export const LoadingCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="bg-white rounded-xl shadow-lg animate-pulse">
          <div className="h-40 bg-gray-300 rounded-t-xl"></div>
          <div className="p-5">
            <div className="h-4 bg-gray-300 rounded mb-2 w-3/4"></div>
            <div className="h-3 bg-gray-300 rounded mb-3 w-1/2"></div>
            <div className="flex justify-between">
              <div className="h-3 bg-gray-300 rounded w-1/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/3"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 text-center">
      <div className="text-6xl mb-4">⚠️</div>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">
        Oops! Algo deu errado
      </h3>
      <p className="text-gray-500 mb-4">
        {message || 'Não foi possível carregar as montanhas. Tente novamente.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          🔄 Tentar novamente
        </button>
      )}
    </div>
  );
};
