import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { colors } from '../utils/theme';

function Chip({ active, onPress, children }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{children}</Text>
    </Pressable>
  );
}

export default function FilterChips({
  subjects,
  subject,
  setSubject,
  onlyAvailable,
  setOnlyAvailable,
  onlyFavorites,
  setOnlyFavorites,
  hasFilters,
  reset,
}) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        <Chip active={onlyAvailable} onPress={() => setOnlyAvailable(!onlyAvailable)}>
          Disponible
        </Chip>
        <Chip active={onlyFavorites} onPress={() => setOnlyFavorites(!onlyFavorites)}>
          Favoris
        </Chip>
        {subjects.map((item) => (
          <Chip
            key={item}
            active={subject === item}
            onPress={() => setSubject(subject === item ? '' : item)}
          >
            {item}
          </Chip>
        ))}
      </ScrollView>
      {hasFilters && (
        <Pressable accessibilityRole="button" onPress={reset} style={styles.reset}>
          <Text style={styles.resetIcon}>×</Text>
          <Text style={styles.resetText}>Réinitialiser les filtres</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  chips: { gap: 8 },
  chip: {
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    borderColor: 'rgba(158,158,158,0.6)',
    backgroundColor: colors.white,
  },
  chipActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  chipText: { fontSize: 14, color: colors.primary },
  chipTextActive: { color: colors.white },
  reset: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  resetIcon: { fontSize: 18, lineHeight: 18, color: colors.primary },
  resetText: { fontSize: 14, color: colors.primary, textDecorationLine: 'underline' },
});
