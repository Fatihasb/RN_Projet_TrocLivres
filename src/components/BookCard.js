import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../utils/theme';

export default function BookCard({ book, owner, isFavorite, onToggleFavorite, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.thumb}>
        {book.coverUrl ? (
          <Image source={{ uri: book.coverUrl }} style={styles.cover} />
        ) : (
          <Ionicons name="book-outline" size={24} color={colors.white} />
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{book.title}</Text>
        <Text style={styles.sub} numberOfLines={1}>{book.author} · {book.subject}</Text>
        <Text style={[styles.status, { color: book.isAvailable ? colors.success : colors.danger }]}>
          {book.isAvailable ? 'Disponible' : 'Indisponible'}
        </Text>
        {owner && (
          <Text style={styles.owner} numberOfLines={1}>
            {owner.fullName} · {owner.school} · Gr. {owner.group} · {owner.year}
          </Text>
        )}
      </View>
      <Pressable
        onPress={onToggleFavorite}
        accessibilityRole="button"
        accessibilityLabel={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        accessibilityState={{ selected: isFavorite }}
        style={styles.heart}
        hitSlop={8}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={22}
          color={isFavorite ? '#EF4444' : colors.textSecondary}
        />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(158,158,158,0.4)',
    backgroundColor: colors.card,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 4,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.thumbnail,
  },
  cover: { width: '100%', height: '100%' },
  info: { flex: 1, minWidth: 0 },
  title: { fontWeight: '600', fontSize: 16, color: colors.text },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 2 },
  status: { fontSize: 12, marginTop: 2 },
  owner: { fontSize: 12, color: colors.primary, marginTop: 2 },
  heart: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
