import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
        <Stack screenOptions={{
          headerShown: false,
        }}>
          <Stack.Screen name="index"/>
          <Stack.Screen name="feed"/>
          <Stack.Screen name="post"/>
          <Stack.Screen name="ticket-scanner"/>
          <Stack.Screen name="price-calculator"/>
          <Stack.Screen name="transitions-demo"/>
          <Stack.Screen name="slide-from-top-example"/>
          <Stack.Screen name="slide-from-bottom-example"/>
          <Stack.Screen name="zoom-in-example"/>
          <Stack.Screen name="draggable-card-example"/>
          <Stack.Screen name="elastic-card-example"/>
          <Stack.Screen name="shared-ig-image-example"/>
          <Stack.Screen name="shared-apple-music-example"/>
          <Stack.Screen name="shared-x-image-example"/>
          <Stack.Screen name="shared-element-info"/>
        </Stack>
    </SafeAreaProvider>
  );
}