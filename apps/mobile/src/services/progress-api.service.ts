import axios from 'axios';
import type { ProgressSyncRequest } from '@kidlearn/shared-types';
import { API_BASE_URL } from '../constants/config';

export async function postProgressSync(
  accessToken: string,
  body: ProgressSyncRequest,
): Promise<boolean> {
  try {
    await axios.post(`${API_BASE_URL}/api/progress/sync`, body, {
      headers: { Authorization: `Bearer ${accessToken}` },
      timeout: 15000,
    });
    return true;
  } catch {
    return false;
  }
}
