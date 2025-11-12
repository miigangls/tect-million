import { useQuery } from '@tanstack/react-query';
import { propertiesApi } from '../api/properties.api';

export function useProperty(id: string) {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => propertiesApi.getById(id),
    enabled: !!id,
  });
}

