import type { ApiAddTagRequest, ApiAddTagResponse, FetchTagsResult } from "../../types/types";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const addTag = async (token: string, name: string, description: string ): Promise<FetchTagsResult> => {
  try {
    const payload: ApiAddTagRequest = { name, description };
    const response = await fetch(`${API_BASE_URL}/user/addTag`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const tag: ApiAddTagResponse | null = await response.json();
      return { tags: tag ? [{ name: tag.name }] : [], error: null };
    } else {
      return { tags: [], error: 'Failed to add tag' };
    }
  } catch (error) {
    return { tags: [], error: 'Error adding tag: ' + (error instanceof Error ? error.message : error) };
  }
};
