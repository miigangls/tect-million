import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { useProperties } from '../useProperties';
import { propertiesApi } from '@/lib/api/properties.api';
import type { PropertiesQuery } from '@/lib/types';

vi.mock('@/lib/api/properties.api');

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useProperties', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe cargar propiedades con parámetros por defecto', async () => {
    const mockData = {
      data: [],
      total: 0,
      page: 1,
      limit: 10,
    };

    vi.mocked(propertiesApi.getAll).mockResolvedValue(mockData);

    const { result } = renderHook(() => useProperties(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(propertiesApi.getAll).toHaveBeenCalledWith({
      page: 1,
      limit: 10,
      sort: '-createdAt',
    });
  });

  it('debe aplicar filtros correctamente', async () => {
    const mockData = {
      data: [],
      total: 0,
      page: 1,
      limit: 10,
    };

    vi.mocked(propertiesApi.getAll).mockResolvedValue(mockData);

    const filters: PropertiesQuery = {
      name: 'Casa',
      priceMin: 100000,
      priceMax: 500000,
      page: 1,
      limit: 20,
      sort: '-price',
    };

    const { result } = renderHook(() => useProperties(filters), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(propertiesApi.getAll).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Casa',
        priceMin: 100000,
        priceMax: 500000,
        limit: 20,
        sort: '-price',
      })
    );
  });
});

