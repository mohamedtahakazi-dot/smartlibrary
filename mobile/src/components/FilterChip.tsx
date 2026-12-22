import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { label: string; active: boolean; onPress: () => void };

export default function FilterChip({ label, active, onPress }: Props) {
  return (
    <Pressable style={[styles.chip, active && styles.active]} onPress={onPress}>
      <Text style={{ color: active ? 'white' : 'black' }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 16, backgroundColor: 'white' },
  active: { backgroundColor: '#6b46a8' },
});
