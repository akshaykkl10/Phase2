const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if(!API_BASE_URL) throw new Error('VITE_API_BASE_URL is not configured.');

export async function APIClient<T>(path: string, method: string, headers: Record<string, string>, body?: Record<string, string>, token?: string, signal?: AbortSignal): Promise<T> {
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

    const response = await fetch(`${API_BASE_URL}${path}`, options);
    if(!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
    }
    return response.json() as Promise<T>;


}
