import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index"
        options={{ title: 'Accueil', tabBarIcon: () => <Text>🏠</Text> }} />
      <Tabs.Screen name="catalogue"
        options={{ title: 'Catalogue', tabBarIcon: () => <Text>📚</Text> }} />
    </Tabs>
  );
}