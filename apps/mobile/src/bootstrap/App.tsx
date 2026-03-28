import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from '../navigation/RootNavigator';
import { useProgressSync } from '../hooks/useProgressSync';

export default function App() {
  // #region agent log
  fetch('http://127.0.0.1:7758/ingest/fc87ff98-72c2-4f57-a8f4-e9523f279c35',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'9b1b2a'},body:JSON.stringify({sessionId:'9b1b2a',runId:'initial',hypothesisId:'H2',location:'apps/mobile/src/bootstrap/App.tsx:8',message:'App component render reached',data:{hasRootNavigator:typeof RootNavigator === 'function'},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  useProgressSync();
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
