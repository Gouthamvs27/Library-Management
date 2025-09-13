import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// You can add interceptors here for handling token refresh or global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle global errors
    if (error.response && error.response.status === 401) {
      // For example, redirect to login or refresh token
      // For now, just log the error
      console.error('Unauthorized, logging out...');
      // In a real app, you would call a logout function from your auth context
    }
    return Promise.reject(error);
  }
);

export default api;
