import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#DFCCB1' },
          headerTintColor: '#846044',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#DFCCB1' },
        }}>
        <Stack.Screen name="index" options={{ title: 'Pantry' }} />
        <Stack.Screen name="recipe-card" options={{ title: 'Recipe Card' }} />
        <Stack.Screen name="pantry-scan" options={{ title: 'Pantry Scan' }} />
      </Stack>
    </>
  );
}
