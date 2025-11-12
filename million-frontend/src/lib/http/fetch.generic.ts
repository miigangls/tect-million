import type {
  FetchOptions,
  FetchResponse,
  FetchError,
  IHttpClient,
} from './fetch.interface';

export class FetchErrorImpl extends Error implements FetchError {
  status?: number;
  statusText?: string;
  data?: unknown;

  constructor(message: string, status?: number, statusText?: string, data?: unknown) {
    super(message);
    this.name = 'FetchError';
    this.status = status;
    this.statusText = statusText;
    this.data = data;
  }
}

function createTimeoutSignal(timeout: number): AbortSignal {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), timeout);
  return controller.signal;
}

function buildQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

export class HttpClient implements IHttpClient {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;
  private defaultTimeout: number;

  constructor(config: {
    baseUrl: string;
    headers?: HeadersInit;
    timeout?: number;
  }) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      ...config.headers,
    };
    this.defaultTimeout = config.timeout || 30000;
  }

  private async fetchWithTimeout(
    url: string,
    options: FetchOptions = {}
  ): Promise<Response> {
    const { timeout = this.defaultTimeout, signal, ...fetchOptions } = options;

    let abortController: AbortController | null = null;
    let timeoutId: NodeJS.Timeout | null = null;

    if (timeout > 0) {
      abortController = new AbortController();
      timeoutId = setTimeout(() => abortController!.abort(), timeout);
    }

    const finalSignal = signal
      ? abortController
        ? this.combineSignals([signal, abortController.signal])
        : signal
      : abortController?.signal;

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        signal: finalSignal,
        headers: {
          ...this.defaultHeaders,
          ...fetchOptions.headers,
        },
      });

      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      return response;
    } catch (error) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (error instanceof Error && error.name === 'AbortError') {
        throw new FetchErrorImpl('Request timeout', 408);
      }
      throw error;
    }
  }

  private combineSignals(signals: AbortSignal[]): AbortSignal {
    const controller = new AbortController();
    signals.forEach((signal) => {
      if (signal.aborted) {
        controller.abort();
      } else {
        signal.addEventListener('abort', () => controller.abort());
      }
    });
    return controller.signal;
  }

  private async parseResponse<T>(response: Response): Promise<FetchResponse<T>> {
    let data: T;
    const contentType = response.headers.get('content-type');

    if (contentType?.includes('application/json')) {
      try {
        data = await response.json();
      } catch (error) {
        throw new FetchErrorImpl('Failed to parse JSON response', response.status, response.statusText);
      }
    } else {
      data = (await response.text()) as unknown as T;
    }

    if (!response.ok) {
      throw new FetchErrorImpl(
        `Request failed with status ${response.status}`,
        response.status,
        response.statusText,
        data
      );
    }

    return {
      data,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    };
  }

  async get<T>(url: string, options?: FetchOptions): Promise<FetchResponse<T>> {
    const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;
    const response = await this.fetchWithTimeout(fullUrl, {
      ...options,
      method: 'GET',
    });
    return this.parseResponse<T>(response);
  }

  async post<T>(
    url: string,
    data?: unknown,
    options?: FetchOptions
  ): Promise<FetchResponse<T>> {
    const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;
    const response = await this.fetchWithTimeout(fullUrl, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
    return this.parseResponse<T>(response);
  }

  async put<T>(
    url: string,
    data?: unknown,
    options?: FetchOptions
  ): Promise<FetchResponse<T>> {
    const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;
    const response = await this.fetchWithTimeout(fullUrl, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
    return this.parseResponse<T>(response);
  }

  async delete<T>(url: string, options?: FetchOptions): Promise<FetchResponse<T>> {
    const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;
    const response = await this.fetchWithTimeout(fullUrl, {
      ...options,
      method: 'DELETE',
    });
    return this.parseResponse<T>(response);
  }

  async request<T>(config: {
    url: string;
    method?: string;
    data?: unknown;
    params?: Record<string, string | number | boolean | undefined>;
    options?: FetchOptions;
  }): Promise<FetchResponse<T>> {
    const { url, method = 'GET', data, params, options } = config;
    let fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;

    if (params) {
      fullUrl += buildQueryString(params);
    }

    const fetchOptions: FetchOptions = {
      ...options,
      method: method.toUpperCase(),
    };

    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      fetchOptions.body = JSON.stringify(data);
    }

    const response = await this.fetchWithTimeout(fullUrl, fetchOptions);
    return this.parseResponse<T>(response);
  }
}

