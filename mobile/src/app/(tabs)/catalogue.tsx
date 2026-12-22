import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator, Button, FlatList, StyleSheet, Text, TextInput, View,
} from 'react-native';
import BookCard from '@/components/BookCard';
import FilterChip from '@/components/FilterChip';
import { getBooks } from '@/services/api';
import type { Book } from '@/types';

export default function Catalogue() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Toutes');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setBooks(await getBooks());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  }, []);

  // Recharge la liste à chaque retour sur cet écran
  useFocusEffect(useCallback(() => { load(); }, [load]));

  if (loading) return <ActivityIndicator style={styles.center} size="large" />;
  if (error)
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
        <Button title="Réessayer" onPress={load} />
      </View>
    );

  const categories = ['Toutes', ...new Set(books.map((b) => b.category))];
  const text = search.trim().toLowerCase();
  const results = books.filter(
    (b) =>
      (b.title.toLowerCase().includes(text) || b.author.toLowerCase().includes(text)) &&
      (category === 'Toutes' || b.category === category) &&
      (!onlyAvailable || b.available > 0),
  );

  return (
    <View style={styles.screen}>
      <TextInput style={styles.input} placeholder="Titre ou auteur"
        value={search} onChangeText={setSearch} />
      <View style={styles.row}>
        {categories.map((c) => (
          <FilterChip key={c} label={c} active={c === category} onPress={() => setCategory(c)} />
        ))}
        <FilterChip label="Disponibles" active={onlyAvailable}
          onPress={() => setOnlyAvailable(!onlyAvailable)} />
      </View>
      <FlatList
        data={results}
        keyExtractor={(b) => b.id}
        renderItem={({ item }) => (
          <BookCard book={item}
            onPress={() => router.push({ pathname: '/books/[id]', params: { id: item.id } })} />
        )}
        ListEmptyComponent={<Text>Aucun livre trouvé.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  input: { backgroundColor: 'white', borderRadius: 10, padding: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
