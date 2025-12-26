const API_BASE_URL = 'http://3.7.81.243/projects/plie-api/public/api/';

const apiService = {
  async get(endpoint: string) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      return await response.json();
    } catch (error) {
      console.error('GET request error:', error);
      throw error;
    }
  },

  async post(endpoint: string, data: {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      console.error('POST request error:', error);
      throw error;
    }
  },

};

export default apiService;