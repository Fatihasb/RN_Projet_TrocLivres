import React from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useCatalog } from '../hooks/useCatalog';
import BookCard from '../components/BookCard';
import FilterChips from '../components/FilterChips';
import { colors } from '../utils/theme';

export default function CatalogScreen() {
  const { user } = useAuth();
  const catalog = useCatalog(user?.id);
  const insets = useSafeAreaInsets();

  const listHeader = (
    <View style={styles.listHeader}>
      <View style={styles.searchWrap}>
        <Ionicons
          name="search"
          size={18}
          color={colors.textSecondary}
          style={styles.searchIcon}
        />
        <TextInput
          value={catalog.query}
          onChangeText={catalog.setQuery}
          placeholder="Rechercher titre, auteur"
          placeholderTextColor={colors.textSecondary}
          style={styles.search}
          accessibilityLabel="Rechercher un livre par titre ou auteur"
        />
      </View>
      <FilterChips {...catalog} />
      {catalog.error !== '' && <Text style={styles.error}>{catalog.error}</Text>}
      <Text style={styles.count}>
        {catalog.books.length} sur {catalog.total} livres · {catalog.studentCount} étudiants
      </Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>Catalogue</Text>
        <Pressable
          onPress={catalog.load}
          accessibilityRole="button"
          accessibilityLabel="Actualiser le catalogue"
          style={styles.refresh}
        >
          <Ionicons name="refresh" size={22} color={colors.white} />
        </Pressable>
      </View>

      {catalog.loading && catalog.total === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={catalog.books}
          keyExtractor={(book) => book.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.empty}>
                {catalog.error ? 'Le catalogue n’a pas pu être chargé.' : 'Aucun livre trouvé'}
              </Text>
              {catalog.error !== '' && (
                <Pressable onPress={catalog.load} accessibilityRole="button">
                  <Text style={styles.retry}>Réessayer</Text>
                </Pressable>
              )}
            </View>
          }
          refreshControl={
            <RefreshControl refreshing={catalog.loading} onRefresh={catalog.load} />
          }
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <BookCard
              book={item}
              owner={catalog.ownerOf(item.ownerId)}
              isFavorite={catalog.favorites.includes(item.id)}
              onToggleFavorite={() => catalog.toggleFavorite(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: colors.primary,
  },
  headerTitle: { color: colors.white, fontSize: 18, fontWeight: '700' },
  refresh: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  list: { padding: 16, paddingBottom: 24 },
  listHeader: { gap: 12, marginBottom: 12 },
  searchWrap: { justifyContent: 'center' },
  searchIcon: { position: 'absolute', left: 12, zIndex: 1 },
  search: {
    height: 44,
    paddingLeft: 40,
    paddingRight: 12,
    borderRadius: 6,
    borderWidth: 1,
    fontSize: 14,
    borderColor: colors.border,
    backgroundColor: colors.white,
    color: colors.text,
  },
  count: { fontSize: 12, color: colors.textSecondary },
  error: { color: colors.error },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyContainer: { alignItems: 'center', paddingVertical: 64 },
  empty: { color: colors.textSecondary, textAlign: 'center' },
  retry: { color: colors.primary, marginTop: 12, textDecorationLine: 'underline' },
});
