const API_URL = 'http://localhost:3000';
import axios from 'axios';

// Sign Up
export const signupRequest = async (email, password) => {
  return await axios.post(
    `${API_URL}/auth/signup`,
    {
      email,
      password,
    },
    {
      withCredentials: true,
    }
  );
};

// Login
export const loginRequest = async (email, password) => {
  return await axios.post(
    `${API_URL}/auth/login`,
    {
      email,
      password,
    },
    {
      withCredentials: true,
    }
  );
};

// Refresh
export const refreshRequest = async () => {
  return await axios.post(
    `${API_URL}/auth/refresh`,
    {},
    {
      withCredentials: true,
    }
  );
};

// Profile
export const profileRequest = async (token) => {
  return await axios.get(`${API_URL}/profile`, {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  });
};
