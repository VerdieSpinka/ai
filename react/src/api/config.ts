import apiClient from './axios';
import { LLMConfig } from '@/types/types';

export async function getConfigExists(): Promise<{ exists: boolean }> {
  const response = await apiClient.get('/api/config/exists');
  return response.data;
}

export async function getConfig(): Promise<{ [key: string]: LLMConfig }> {
  const response = await apiClient.get('/api/config');
  return response.data;
}

export async function updateConfig(config: {
  [key: string]: LLMConfig
}): Promise<{ status: string; message: string }> {
  const response = await apiClient.post('/api/config', config);
  return response.data;
}
