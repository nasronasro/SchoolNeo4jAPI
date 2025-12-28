import axios from 'axios';
import { API_CONFIG } from '../config';

// Pre-configured axios instance
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
});

export const useApi = () => {
  
  const searchSchools = async (techNames) => {
    const response = await api.post(API_CONFIG.ENDPOINTS.SEARCH, techNames);
    return response.data;
  };

  const getSchoolDetails = async (id) => {
    const response = await api.get(API_CONFIG.ENDPOINTS.DETAIL(id));
    return response.data;
  };

  const getVisualization = async () => {
    const response = await api.get(API_CONFIG.ENDPOINTS.VISUALIZE);
    return response.data;
  };

  const createSchool = async (schoolData) => {
    // Matches the [HttpPost("schools")] in ManagementController
    const response = await api.post(API_CONFIG.ENDPOINTS.ADMIN, schoolData);
    return response.data;
  };

  return { searchSchools, getSchoolDetails, getVisualization, createSchool };
};