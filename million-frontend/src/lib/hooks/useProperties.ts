import { useQuery } from '@tanstack/react-query';
import { propertiesApi } from '../api/properties.api';
import type { PropertiesQuery } from '../types';
import { useMemo, useEffect, useState, useRef } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, delay]);

  return debouncedValue;
}

export function useProperties(params: PropertiesQuery = {}) {
  const debouncedParams = useDebounce(params, 300);

  const queryParams = useMemo(() => {
    const cleanParams: PropertiesQuery = {};
    if (debouncedParams.name) cleanParams.name = debouncedParams.name;
    if (debouncedParams.address) cleanParams.address = debouncedParams.address;
    if (debouncedParams.priceMin !== undefined) cleanParams.priceMin = debouncedParams.priceMin;
    if (debouncedParams.priceMax !== undefined) cleanParams.priceMax = debouncedParams.priceMax;
    cleanParams.page = debouncedParams.page || 1;
    cleanParams.limit = debouncedParams.limit || 10;
    cleanParams.sort = debouncedParams.sort || '-createdAt';
    return cleanParams;
  }, [debouncedParams]);

  return useQuery({
    queryKey: ['properties', queryParams],
    queryFn: async ({ signal }) => {
      return propertiesApi.getAll(queryParams);
    },
    enabled: true,
  });
}

