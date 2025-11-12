import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { useProperty } from '../useProperty';
import { propertiesApi } from '@/lib/api/properties.api';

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

describe('useProperty', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe cargar una propiedad por ID', async () => {
    const mockProperty = {
      _id: '1',
      idOwner: 'owner1',
      name: 'Casa Moderna',
      address: 'Calle Principal 123',
      price: 250000,
      imageUrl: 'https://example.com/image.jpg',
    };

    vi.mocked(propertiesApi.getById).mockResolvedValue(mockProperty);

    const { result } = renderHook(() => useProperty('1'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(propertiesApi.getById).toHaveBeenCalledWith('1');
    expect(result.current.data).toEqual(mockProperty);
  });

  it('no debe hacer la petición si el ID está vacío', () => {
    const { result } = renderHook(() => useProperty(''), {
      wrapper: createWrapper(),
    });

    expect(result.current.isFetching).toBe(false);
    expect(propertiesApi.getById).not.toHaveBeenCalled();
  });
});

