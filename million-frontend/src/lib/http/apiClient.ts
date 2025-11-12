import { HttpClient } from './fetch.generic';
import type { IHttpClient } from './fetch.interface';

export function createApiClient(baseUrl: string): IHttpClient {
  return new HttpClient({
    baseUrl,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 30000,
  });
}

export const apiClient = createApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
);

