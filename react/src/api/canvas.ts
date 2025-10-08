import apiClient from './axios';
import { CanvasData, Message, Session } from '@/types/types'
import { ToolInfo } from '@/api/model'

export type ListCanvasesResponse = {
  id: string
  name: string
  description?: string
  thumbnail?: string
  created_at: string
}

export async function listCanvases(): Promise<ListCanvasesResponse[]> {
  const response = await apiClient.get('/api/canvas/list');
  return response.data;
}

export async function createCanvas(data: {
  name: string
  canvas_id: string
  messages: Message[]
  session_id: string
  text_model: {
    provider: string
    model: string
    url: string
  }
  tool_list: ToolInfo[]

  system_prompt: string
}): Promise<{ id: string }> {
  const response = await apiClient.post('/api/canvas/create', data);
  return response.data;
}

export async function getCanvas(
  id: string
): Promise<{ data: CanvasData; name: string; sessions: Session[] }> {
  const response = await apiClient.get(`/api/canvas/${id}`);
  return response.data;
}

export async function saveCanvas(
  id: string,
  payload: {
    data: CanvasData
    thumbnail: string
  }
): Promise<void> {
  const response = await apiClient.post(`/api/canvas/${id}/save`, payload);
  return response.data;
}

export async function renameCanvas(id: string, name: string): Promise<void> {
  const response = await apiClient.post(`/api/canvas/${id}/rename`, { name });
  return response.data;
}

export async function deleteCanvas(id: string): Promise<void> {
  const response = await apiClient.delete(`/api/canvas/${id}/delete`);
  return response.data;
}
