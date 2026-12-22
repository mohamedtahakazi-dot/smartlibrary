import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="books/[id]" options={{ title: 'Fiche du livre' }} />
    </Stack>
  );
}
