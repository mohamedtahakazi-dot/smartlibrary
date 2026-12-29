import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator, Alert, Button, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { borrowBook, deleteBook, getBook } from '@/services/api';
import type { Book } from '@/types';

const messageOf = (e: unknown) => (e instanceof Error ? e.message : 'Erreur inconnue');

export default function BookDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [error, setError] = useState('');
  const [borrower, setBorrower] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      setBook(await getBook(id));
    } catch (e) {
      setError(messageOf(e));
    }
  }, [id]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  async function borrow() {
    if (!borrower.trim()) {
      Alert.alert('Nom obligatoire', "Saisissez le nom de l'emprunteur.");
      return;
    }
    setBusy(true);
    try {
      await borrowBook(id, borrower.trim());
      setBorrower('');
      Alert.alert('Succès', 'Emprunt enregistré.');
      await load(); // met à jour la disponibilité
    } catch (e) {
      Alert.alert('Emprunt refusé', messageOf(e));
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setBusy(true);
    try {
      await deleteBook(id);
      router.back();
    } catch (e) {
      Alert.alert('Suppression refusée', messageOf(e));
    } finally {
      setBusy(false);
    }
  }

  const confirmRemove = () =>
    Alert.alert('Supprimer', 'Supprimer ce livre ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: remove },
    ]);

  if (error)
    return (
      <View style={styles.screen}>
        <Text>{error}</Text>
        <Button title="Réessayer" onPress={load} />
      </View>
    );
  if (!book) return <ActivityIndicator style={styles.screen} size="large" />;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{book.title}</Text>
      <Text>Auteur : {book.author}</Text>
      <Text>Catégorie : {book.category}</Text>
      <Text>Disponibles : {book.available} sur {book.totalCopies}</Text>

      <TextInput style={styles.input} placeholder="Nom de l'emprunteur"
        value={borrower} onChangeText={setBorrower} />
      <Button title="Emprunter" onPress={borrow} disabled={busy || book.available === 0} />
      <Button title="Supprimer" color="crimson" onPress={confirmRemove} disabled={busy} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: 'bold' },
  input: { backgroundColor: 'white', borderRadius: 10, padding: 12 },
});
