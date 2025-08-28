const API_BASE_URL = 'http://192.168.0.198:1028';

// Memory-based storage for artifacts (replace with localStorage in your actual app)
let memoryStorage = {
  access_token: null,
  user_data: null
};

const getItem = (key) => {
  // In your actual app, use: return localStorage.getItem(key);
  return memoryStorage[key];
};

const setItem = (key, value) => {
  // In your actual app, use: localStorage.setItem(key, value);
  memoryStorage[key] = value;
};

const removeItem = (key) => {
  // In your actual app, use: localStorage.removeItem(key);
  delete memoryStorage[key];
};

class ApiService {
  constructor() {
    this.baseHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = getItem('access_token');
    
    const config = {
      mode: 'cors',
      headers: {
        ...this.baseHeaders,
        ...(token && endpoint !== '/auth/login' && {
          Authorization: `Bearer ${token}`
        }),
        ...options.headers,
      },
      ...options,
    };

    console.log('🌐 API call to:', url);
    console.log('📋 Request config:', {
      method: config.method || 'GET',
      headers: config.headers,
      body: config.body,
      mode: config.mode
    });

    try {
      const response = await fetch(url, config);
      
      console.log('📡 Response status:', response.status, response.statusText);
      
      if (response.status === 401 || response.status === 403) {
        console.log('🔒 Authentication failed, clearing auth data');
        this.clearAuthData();
        throw new Error('Authentication failed');
      }
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API Error response:', errorText);
        
        let errorData = {};
        try {
          errorData = JSON.parse(errorText);
        } catch (e) {
          errorData = { message: errorText };
        }
        
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const responseData = await response.json();
      console.log('✅ API Success response:', responseData);
      return responseData;
    } catch (error) {
      console.error('❌ API Request failed:', error);
      
      // Enhanced error handling for common network issues
      if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
        console.error('🚨 Network Error Details:');
        console.error('- This is likely a CORS or network connectivity issue');
        console.error('- Check if the API server is running at:', API_BASE_URL);
        console.error('- Verify CORS is configured on the server');
        console.error('- Try accessing the API directly in browser:', url);
        
        throw new Error(`Network Error: Cannot connect to ${API_BASE_URL}. Check server status and CORS configuration.`);
      }
      
      throw error;
    }
  }

  // Test connectivity method
  async testConnection() {
    try {
      console.log('🔍 Testing API connectivity...');
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Accept': 'application/json'
        }
      });
      
      console.log('✅ Connection test successful:', response.status);
      return true;
    } catch (error) {
      console.error('❌ Connection test failed:', error);
      return false;
    }
  }

  // Authentication Methods
  async login(username, password) {
    try {
      // Test connectivity first
      console.log('🔍 Testing API connectivity before login...');
      
      const formData = new URLSearchParams();
      formData.append('grant_type', 'password');
      formData.append('username', username);
      formData.append('password', password);
      formData.append('scope', '');
      formData.append('client_id', 'string');
      formData.append('client_secret', '********');

      console.log('🔐 Attempting login for:', username);
      console.log('📤 Form data:', Object.fromEntries(formData));

      const response = await this.request('/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json'
        },
        body: formData,
      });

      // Store token and user data
      const { access_token } = response;
      setItem('access_token', access_token);
      
      // Decode JWT to get user info
      const payload = JSON.parse(atob(access_token.split('.')[1]));
      const userData = {
        id: payload.id,
        email: payload.sub,
        role: payload.role_name
      };
      setItem('user_data', JSON.stringify(userData));
      
      console.log('✅ Login successful for:', userData.email);
      return response;
    } catch (error) {
      console.error('🔐 Login failed:', error);
      throw error;
    }
  }

  // Dashboard API Methods
  async getDashboardData() {
    return await this.request('/dashboard');
  }

  async getWaves() {
    return await this.request('/waves');
  }

  async getLaunchPads() {
    return await this.request('/launchpads');
  }

  async getQueuePads() {
    return await this.request('/queuepads');
  }

  async controlWave(waveId, action) {
    return await this.request(`/waves/${waveId}/control`, {
      method: 'POST',
      body: JSON.stringify({ action }),
    });
  }

  async updateLaneSignal(padId, lane, signal) {
    return await this.request(`/launchpads/${padId}/lanes/${lane}`, {
      method: 'PATCH',
      body: JSON.stringify({ signal }),
    });
  }

  // Utility Methods
  isTokenExpired() {
    const token = getItem('access_token');
    if (!token) return true;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch (error) {
      return true;
    }
  }

  getTokenExpiryTime() {
    const token = getItem('access_token');
    if (!token) return 0;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      const timeLeft = payload.exp - currentTime;
      return Math.max(0, Math.floor(timeLeft / 60));
    } catch (error) {
      return 0;
    }
  }

  getUserData() {
    const userData = getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  }

  clearAuthData() {
    removeItem('access_token');
    removeItem('user_data');
  }

  // Token refresh method (if your API supports it)
  async refreshToken() {
    try {
      const response = await this.request('/auth/refresh', {
        method: 'POST'
      });
      
      if (response.access_token) {
        setItem('access_token', response.access_token);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  }
}

export default new ApiService();