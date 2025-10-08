import apiClient from './axios';

export type ModelInfo = {
  provider: string
  model: string
  type: 'text' | 'image' | 'tool' | 'video'
  url: string
}

export type ToolInfo = {
  provider: string
  id: string
  display_name?: string | null
  type?: 'image' | 'tool' | 'video'
}

export async function listModels(): Promise<{
  llm: ModelInfo[]
  tools: ToolInfo[]
}> {
  try {
    const [modelsResp, toolsResp] = await Promise.all([
      apiClient.get('/api/list_models'),
      apiClient.get('/api/list_tools'),
    ]);

    return {
      llm: modelsResp.data,
      tools: toolsResp.data,
    };
  } catch (error) {
    console.error('Failed to list models:', error);
    return {
      llm: [],
      tools: [],
    };
  }
}
