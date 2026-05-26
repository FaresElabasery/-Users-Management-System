import { useQuery } from '@tanstack/react-query';
import { Country } from '../types';

export function useCountries() {
  return useQuery<Country[]>({
    queryKey: ['countries'],
    queryFn: async () => {
      const response = await fetch('/api/countries');
      if (!response.ok) {
        throw new Error('Failed to fetch countries');
      }
      return response.json();
    },
    staleTime: Infinity, // Country list is static, no need to refetch
  });
}
