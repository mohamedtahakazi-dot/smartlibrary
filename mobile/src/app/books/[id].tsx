import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function BookDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ padding: 16 }}>
      <Text>Livre numéro {id}</Text>
    </View>
  );
}
