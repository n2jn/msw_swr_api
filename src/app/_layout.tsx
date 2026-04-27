import { SplashScreen, Stack } from 'expo-router';
import { useEffect, useState } from 'react';

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();


export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    async function doAsyncStuff() {
      try {
        // Wait for MSW to be ready in dev mode
        if (__DEV__) {
          const { mswReady } = await import('@/mocks/init');
          await mswReady;
        }
      } catch (e) {
        console.warn(e);
      } finally {
        setIsReady(true);
      }
    }

    doAsyncStuff();
  }, []);


  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <Stack />
  );
}
