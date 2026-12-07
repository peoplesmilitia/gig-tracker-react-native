import { Platform } from 'react-native';

const DEVICE_LAN_BASE_URL = 'http://192.168.1.50:4000';

export function getApiBaseUrl() {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:4000';
  }

  if (Platform.OS === 'ios') {
    return 'http://127.0.0.1:4000';
  }

  return DEVICE_LAN_BASE_URL;
}

const BASE_URL = getApiBaseUrl();

function throwApiError(response, data, fallbackMessage) {
  const error = new Error(data.error || data.message || fallbackMessage);
  error.status = response.status;
  throw error;
}

export const authApi = {
  login: async (email, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throwApiError(response, data, 'Login failed');
    }

    return data;
  },

  register: async (name, email, password) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throwApiError(response, data, 'Registration failed');
    }

    return data;
  },

  getMe: async (token) => {
    const response = await fetch(`${BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throwApiError(response, data, 'Unauthorized');
    }

    return data;
  },
};

export const gigApi = {
  getEntries: async (token) => {
    const response = await fetch(`${BASE_URL}/entries`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throwApiError(response, data, 'Failed to fetch entries');
    }

    return data;
  },

  createEntry: async (entryData, token) => {
    const response = await fetch(`${BASE_URL}/entries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(entryData),
    });

    const data = await response.json();

    if (!response.ok) {
      throwApiError(response, data, 'Failed to create entry');
    }

    return data;
  },
};