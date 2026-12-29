import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  <Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown : false }} />
    <Stack.Screen name="livre/[id]" options={{ title : "Détail du livre" }} />
    <Stack.Screen name="formulaire" options={{ title : "Formulaire livre" }} />
  </Stack> ) }
