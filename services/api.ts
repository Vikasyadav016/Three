import * as SecureStore from 'expo-secure-store';

const BASE_URL = "http://localhost:3000"; // Update to your backend URL

async function getAuthToken(): Promise<string | null> {
  return await SecureStore.getItemAsync('authToken');
}

async function apiRequest(endpoint: string, options: RequestInit = {}): Promise<any> {
  const token = await getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers as Record<string, string>,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ message: 'Network error' }));
    throw new Error(errorData.message || `HTTP ${res.status}`);
  }

  return res.json();
}

export async function apiLogin(phone: string, credential: string, isOtp: boolean = false): Promise<{ token: string; user: any }> {
  const body = isOtp ? { phone, otp: credential } : { phone, password: credential };
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function apiSignup(userData: any, imageUri?: string): Promise<{ token: string; user: any }> {
  const formData = new FormData();
  
  // Append text fields
  Object.keys(userData).forEach(key => {
    if (key === 'crops') {
      formData.append(key, JSON.stringify(userData[key]));
    } else {
      formData.append(key, userData[key]);
    }
  });

  // Append image if provided
  if (imageUri) {
    const filename = imageUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename || '');
    const type = match ? `image/${match[1]}` : 'image';
    
    formData.append('image', {
      uri: imageUri,
      name: filename,
      type,
    } as any);
  }

  return apiRequest('/auth/register', {
    method: 'POST',
    body: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

export async function apiLogout(): Promise<void> {
  // If backend has logout endpoint, call it
  // For now, just clear local token
  await SecureStore.deleteItemAsync('authToken');
}

export { apiRequest };