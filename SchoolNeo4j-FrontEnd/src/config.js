// src/config.js
export const API_CONFIG = {
  // Use environment variables or fallback to local dev URL
  BASE_URL: import.meta.env.VITE_API_URL || "https://localhost:7047",
  ENDPOINTS: {
    SEARCH: "/api/schools/search",
    DETAIL: (id) => `/api/schools/${id}`,
    VISUALIZE: "/api/curriculum/visualize",
    ADMIN: "/api/management/schools",
  }

};