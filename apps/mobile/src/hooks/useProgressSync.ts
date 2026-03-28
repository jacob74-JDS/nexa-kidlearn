import NetInfo from '@react-native-community/netinfo';
import { useEffect } from 'react';
import { flushSyncQueue } from '../sync/progressSync';
import { getAccessToken } from '../services/storage.service';

export function useProgressSync(): void {
  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7758/ingest/fc87ff98-72c2-4f57-a8f4-e9523f279c35',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'9b1b2a'},body:JSON.stringify({sessionId:'9b1b2a',runId:'initial',hypothesisId:'H3',location:'apps/mobile/src/hooks/useProgressSync.ts:8',message:'useProgressSync effect initialized',data:{},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const sub = NetInfo.addEventListener((state) => {
      // #region agent log
      fetch('http://127.0.0.1:7758/ingest/fc87ff98-72c2-4f57-a8f4-e9523f279c35',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'9b1b2a'},body:JSON.stringify({sessionId:'9b1b2a',runId:'initial',hypothesisId:'H4',location:'apps/mobile/src/hooks/useProgressSync.ts:11',message:'NetInfo event fired',data:{isConnected:state.isConnected,isInternetReachable:state.isInternetReachable},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      if (state.isConnected) {
        void (async () => {
          const token = await getAccessToken();
          // #region agent log
          fetch('http://127.0.0.1:7758/ingest/fc87ff98-72c2-4f57-a8f4-e9523f279c35',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'9b1b2a'},body:JSON.stringify({sessionId:'9b1b2a',runId:'initial',hypothesisId:'H5',location:'apps/mobile/src/hooks/useProgressSync.ts:16',message:'Sync path started',data:{hasToken:Boolean(token)},timestamp:Date.now()})}).catch(()=>{});
          // #endregion
          await flushSyncQueue(token);
        })().catch((error: unknown) => {
          // #region agent log
          fetch('http://127.0.0.1:7758/ingest/fc87ff98-72c2-4f57-a8f4-e9523f279c35',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'9b1b2a'},body:JSON.stringify({sessionId:'9b1b2a',runId:'initial',hypothesisId:'H5',location:'apps/mobile/src/hooks/useProgressSync.ts:20',message:'Sync path threw error',data:{error:error instanceof Error ? error.message : String(error)},timestamp:Date.now()})}).catch(()=>{});
          // #endregion
          throw error;
        });
      }
    });
    return () => sub();
  }, []);
}
