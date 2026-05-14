import { Platform } from 'react-native';
import { storage } from './storage';

// const BASE_URL = Platform.OS === 'android'
//   ? 'http://10.0.2.2:4000'
//   : 'http://localhost:4000';
const BASE_URL = "https://humble-pancake-p6g999wxgqg2jrp-4000.app.github.dev";


const DEBUG = true;

const log = (...args: any[]) => {
  if (DEBUG) console.log('[API]', ...args);
};

// ---------------- TOKEN ----------------
async function getAuthToken(): Promise<string | null> {
  return await storage.getItem('authToken');
}

// ---------------- CORE REQUEST ----------------
async function apiRequest(
  endpoint: string,
  options: RequestInit = {},
  requireAuth: boolean = true
) {
  const headers: any = {
    ...(options.headers || {}),
  };

  // Add JSON header only if not FormData
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  // Attach token
  if (requireAuth) {
    const token = await getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  log('➡️ Request:', endpoint, options);

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  let data: any = null;

  try {
    data = await res.json();
  } catch {
    // ignore parse error
  }

  log('⬅️ Response:', res.status, data);

  if (!res.ok) {
    throw new Error(data?.message || `HTTP ${res.status}`);
  }

  return data;
}

// ---------------- REST METHODS ----------------
export const apiGet = (endpoint: string, requireAuth = true) =>
  apiRequest(endpoint, { method: 'GET' }, requireAuth);

export const apiPost = (endpoint: string, data: any, requireAuth = true) =>
  apiRequest(
    endpoint,
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
    requireAuth
  );

export const apiPut = (endpoint: string, data: any, requireAuth = true) =>
  apiRequest(
    endpoint,
    {
      method: 'PUT',
      body: JSON.stringify(data),
    },
    requireAuth
  );

export const apiDelete = (endpoint: string, requireAuth = true) =>
  apiRequest(endpoint, { method: 'DELETE' }, requireAuth);

// ---------------- AUTH ----------------
export async function apiLogin(
  phone: string,
  credential: string,
  isOtp = false
) {
  const body = isOtp
    ? { phone, otp: credential }
    : { phone, password: credential };

  return apiPost('/auth/farmer/login', body, false);
}

export async function apiSignup(userData: any, imageUri?: string) {
  const formData = new FormData();

  // Append fields
  Object.keys(userData).forEach((key) => {
    const value =
      key === 'crops' ? JSON.stringify(userData[key]) : userData[key];

    formData.append(key, value);
  });

  // Append image
  if (imageUri) {
    const filename = imageUri.split('/').pop() || 'image.jpg';
    const ext = filename.split('.').pop();

    formData.append('image', {
      uri: imageUri,
      name: filename,
      type: `image/${ext}`,
    } as any);
  }

  return apiRequest(
    '/auth/farmer/signup',
    {
      method: 'POST',
      body: formData,
    },
    false
  );
}

// ---------------- LOGOUT ----------------
export async function apiLogout() {
  await storage.removeItem('authToken');
  await storage.removeItem('userData');
}

// ---------------- UPDATE USER ----------------
export async function apiUpdateUser(userData: any) {
  return apiPut('/auth/farmer/profile', userData);
}

export async function apiGetUserProfile() {
  return apiGet('/auth/farmer/profile');
}

export async function apiGetNotifications() {
  return apiGet('/notifications');
}

export async function apiUpdateNotification(id: string, data: any) {
  return apiPut(`/notifications/${id}`, data);
}

export async function apiDeleteNotification(id: string) {
  return apiDelete(`/notifications/${id}`);
}

export async function apiGetCrops() {
  return apiGet('/crops');
}

export async function apiCreateCrop(cropData: any) {
  return apiPost('/crops', cropData);
}

export async function apiUpdateCrop(id: string, cropData: any) {
  return apiPut(`/crops/${id}`, cropData);
}

export async function apiDeleteCrop(id: string) {
  return apiDelete(`/crops/${id}`);
}

export async function apiGetScans() {
  return apiGet('/scans');
}

export async function apiGetScanById(id: string) {
  return apiGet(`/scans/${id}`);
}

export async function apiAnalyzeCrop(scanData: any) {
  return apiPost('/scans/analyze', scanData);
}

export async function apiCreateScan(scanData: any) {
  return apiPost('/scans', scanData);
}

export async function apiGetSupportOverview() {
  return apiGet('/support');
}

export async function apiSubmitSupportRequest(data: any) {
  return apiPost('/support/request', data);
}

