export const SERVER_URL = (import.meta.env.VITE_SERVER_URL || "http://localhost:3000").replace(/\/$/, "");
export const BASE_URL = `${SERVER_URL}/api/v1`;
  
export const AuthHeader = (type) => {
  const token = localStorage.getItem("token");
  const headers = {};

  if (type === 'json') {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};
