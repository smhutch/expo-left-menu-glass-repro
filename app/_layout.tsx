import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { Text, View } from 'react-native';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="example-1" options={{
            presentation: 'card',
        }} />
        <Stack.Screen name="example-2" options={{ 
          presentation: 'card',
          headerShown: true,
          headerLeft: () => {
            return (
              <View style={{ padding: 2,  backgroundColor: 'red', flexGrow: 1, }}>
                <Text style={{ color: 'white', fontSize: 12, backgroundColor: 'blue' }}>Custom back button</Text>
              </View>
            )
          },
          headerRight: undefined
        }}/>
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
