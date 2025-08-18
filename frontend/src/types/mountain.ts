export interface Mountain {
  id: string;
  name: string;
  altitude: number;
  country: string;
  state: string;
  difficulty: 'Iniciante' | 'Intermediária' | 'Avançada' | 'Extrema';
  
  // Informações detalhadas
  description: string;
  shortDescription: string;
  uiaaGrade?: string;
  ydsGrade?: string;
  
  // Época e condições
  bestSeason?: string;
  climbingDuration?: string;
  weatherConditions?: string;
  
  // Logística
  logistics?: string;
  basecamp?: string;
  accommodation?: string;
  permits: boolean;
  
  // Aspectos culturais e históricos
  culture?: string;
  firstAscent?: string;
  historicalFacts?: string;
  
  // Características físicas
  rockType?: string;
  prominence?: number;
  isolation?: number;
  
  // Coordenadas geográficas
  latitude?: number;
  longitude?: number;
  
  // URLs e recursos
  imageUrl?: string;
  mapUrl?: string;
  
  // Metadados
  createdAt: string;
  updatedAt: string;
}

export interface MountainFilters {
  country?: string;
  difficulty?: string;
  search?: string;
  altitude?: {
    min?: number;
    max?: number;
  };
  permits?: boolean;
}

export type DifficultyLevel = Mountain['difficulty'];

export interface MountainSummary {
  id: string;
  name: string;
  altitude: number;
  country: string;
  difficulty: DifficultyLevel;
  shortDescription: string;
  imageUrl?: string;
}
