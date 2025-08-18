import { useQuery } from '@tanstack/react-query';
import { mountainService } from '../services/mountainService';
import type { MountainFilters } from '../types/mountain';

export const useMountains = (filters?: MountainFilters) => {
  return useQuery({
    queryKey: ['mountains', filters],
    queryFn: () => mountainService.getMountains(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useMountain = (id: string) => {
  return useQuery({
    queryKey: ['mountain', id],
    queryFn: () => mountainService.getMountainById(id),
    enabled: !!id,
  });
};
