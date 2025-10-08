export interface KnowledgeBase {
  id: string;
  name: string;
  content?: string;
  cover?: string;
  description?: string;
  is_public?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface KnowledgeListParams {
  page?: number;
  page_size?: number;
  search?: string;
}

export const getKnowledgeList = async (params: KnowledgeListParams) => {
  console.log('getKnowledgeList', params);
  return {
    data: {
      list: [] as KnowledgeBase[],
      pagination: {
        total_pages: 0,
      },
    },
  };
};

export const saveEnabledKnowledgeDataToSettings = async (data: any) => {
  console.log('saveEnabledKnowledgeDataToSettings', data);
};

export const getKnowledgeById = async (id: string): Promise<KnowledgeBase | null> => {
  console.log('getKnowledgeById', id);
  return {
    id,
    name: 'Mock Knowledge',
  };
};