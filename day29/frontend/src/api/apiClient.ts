const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if(!API_BASE_URL) throw new Error('VITE_API_BASE_URL is not configured.');

export class APIError extends Error {
    status: number;
    code: string;
    constructor(message: string, status: number, code: string) {
        super(message);
        this.status = status;
        this.code = code;
    }
}

export async function APIClient<T>(
    path: string, 
    method: string, 
    headers: Record<string, string>, 
    body?: Record<string, string>,  
    signal?: AbortSignal, 
    token?: string | null): Promise<T> {
    const requestHeaders = new Headers(headers);
    if(token) {
        requestHeaders.set('Authorization', `Bearer ${token}`);
    }
    
    const options: RequestInit = {
        method,
        headers: requestHeaders,
    }
    
    if(body !== undefined && method !== 'GET') {
        options.body = JSON.stringify(body);
    }
    
    if (signal) {
        options.signal = signal;
    }
    try {
        const response = await fetch(`${API_BASE_URL}${path}`, options);
        const data = await response.json();
        if(!response.ok) {
            throw new APIError(`API request failed with status ${response.status}`, response.status, data.error.code || 'UNKNOWN_ERROR');
        }
        return data as Promise<T>;
    } catch (error: unknown) {
        if (error instanceof Error && error.name === 'AbortError') {
            throw new Error('Request was aborted', { cause: error });
        }
        throw error;
    }           
}
