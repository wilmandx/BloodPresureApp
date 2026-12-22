import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppThemeProvider, DEFAULT_COLOR_SCHEME } from '@/theme/AppThemeProvider';
import { fontAssets } from '@/theme/fonts';
import { typography } from '@/theme/tokens';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppThemeProvider scheme={DEFAULT_COLOR_SCHEME}>
      <StatusBar style={DEFAULT_COLOR_SCHEME === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerTitleStyle: typography.headlineSm }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="add-reading"
          options={{ presentation: 'modal', title: 'Add Reading' }}
        />
      </Stack>
    </AppThemeProvider>
  );
}
