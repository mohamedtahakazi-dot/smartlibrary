import { Pressable, StyleSheet, Text } from 'react-native';
import type { Book } from '@/types';

export default function BookCard({ book, onPress }: { book: Book; onPress: () => void }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{book.title}</Text>
      <Text>{book.author} · {book.category}</Text>
      <Text style={{ color: book.available > 0 ? 'green' : 'crimson' }}>
        {book.available} disponible(s)
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 10, gap: 4 },
  title: { fontSize: 17, fontWeight: 'bold' },
});
