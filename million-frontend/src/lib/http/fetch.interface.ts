export interface FetchOptions extends RequestInit {
  timeout?: number;
  signal?: AbortSignal;
}

export interface FetchResponse<T = unknown> {
  data: T;
  status: number;
  statusText: string;
  headers: Headers;
}

export interface FetchError {
  message: string;
  status?: number;
  statusText?: string;
  data?: unknown;
}

export interface IHttpClient {
  get<T>(url: string, options?: FetchOptions): Promise<FetchResponse<T>>;
  post<T>(url: string, data?: unknown, options?: FetchOptions): Promise<FetchResponse<T>>;
  put<T>(url: string, data?: unknown, options?: FetchOptions): Promise<FetchResponse<T>>;
  delete<T>(url: string, options?: FetchOptions): Promise<FetchResponse<T>>;
  request<T>(config: {
    url: string;
    method?: string;
    data?: unknown;
    params?: Record<string, string | number | boolean | undefined>;
    options?: FetchOptions;
  }): Promise<FetchResponse<T>>;
}

