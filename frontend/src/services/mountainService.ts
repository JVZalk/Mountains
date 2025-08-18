import axios from 'axios';
import { type Mountain, type MountainFilters } from '../types/mountain';

// API URL - can be overridden by environment variable
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const mountainService = {
  async getMountains(filters?: MountainFilters): Promise<Mountain[]> {
    const params = new URLSearchParams();
    
    if (filters?.country) {
      params.append('country', filters.country);
    }
    
    if (filters?.difficulty) {
      params.append('difficulty', filters.difficulty);
    }
    
    const response = await api.get(`/mountains?${params.toString()}`);
    return response.data;
  },

  async getMountainById(id: string): Promise<Mountain> {
    const response = await api.get(`/mountains/${id}`);
    return response.data;
  },

  async createMountain(mountain: Omit<Mountain, 'id'>): Promise<Mountain> {
    const response = await api.post('/mountains', mountain);
    return response.data;
  },

  async updateMountain(id: string, mountain: Partial<Omit<Mountain, 'id'>>): Promise<Mountain> {
    const response = await api.put(`/mountains/${id}`, mountain);
    return response.data;
  },

  async deleteMountain(id: string): Promise<void> {
    await api.delete(`/mountains/${id}`);
  },
};
