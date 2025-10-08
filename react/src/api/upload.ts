import apiClient from './axios';
import { compressImageFile } from '@/utils/imageUtils';

export async function uploadImage(
  file: File
): Promise<{ file_id: string; width: number; height: number; url: string }> {
  // Compress image before upload
  const compressedFile = await compressImageFile(file);

  const formData = new FormData();
  formData.append('file', compressedFile);
  const response = await apiClient.post('/api/upload_image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
}
