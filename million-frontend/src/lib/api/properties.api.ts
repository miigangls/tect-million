import { apiClient } from '../http/apiClient';
import type { Property, Paginated, PropertiesQuery } from '../types';

export const propertiesApi = {
  getAll: async (params?: PropertiesQuery): Promise<Paginated<Property>> => {
    const response = await apiClient.request<Paginated<Property>>({
      url: '/properties',
      method: 'GET',
      params: params as Record<string, string | number | boolean | undefined>,
    });
    return response.data;
  },

  getById: async (id: string): Promise<Property> => {
    const response = await apiClient.request<Property>({
      url: `/properties/${id}`,
      method: 'GET',
    });
    return response.data;
  },
};

