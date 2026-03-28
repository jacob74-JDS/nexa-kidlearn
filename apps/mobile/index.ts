import { registerRootComponent } from 'expo';

import App from './src/bootstrap/App';

// #region agent log
fetch('http://127.0.0.1:7758/ingest/fc87ff98-72c2-4f57-a8f4-e9523f279c35',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'9b1b2a'},body:JSON.stringify({sessionId:'9b1b2a',runId:'initial',hypothesisId:'H1',location:'apps/mobile/index.ts:5',message:'entrypoint loaded before registerRootComponent',data:{platform:globalThis?.navigator?.userAgent ?? 'unknown'},timestamp:Date.now()})}).catch(()=>{});
// #endregion

registerRootComponent(App);
