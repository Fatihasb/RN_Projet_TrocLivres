import AsyncStorage from '@react-native-async-storage/async-storage';

const CATALOG_PREFIX = 'troclivres:catalog:';

export const CATALOG_KEYS = {
  books: 'books',
  demoUsers: 'demoUsers',
  favorites: 'favorites',
  seedVersion: 'seedVersion',
};

export async function saveData(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.log('Erreur de sauvegarde', key, e);
    throw e;
  }
}

export async function loadData(key, defaultValue = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    console.log('Erreur de lecture', key, e);
    return defaultValue;
  }
}

export async function removeData(key) {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.log('Erreur de suppression', key, e);
  }
}

export function getCatalogData(key, defaultValue = null) {
  return loadData(CATALOG_PREFIX + key, defaultValue);
}

export function setCatalogData(key, value) {
  return saveData(CATALOG_PREFIX + key, value);
}

export const getBooks = () => getCatalogData(CATALOG_KEYS.books, []);
export const saveBooks = (books) => setCatalogData(CATALOG_KEYS.books, books);
export const getDemoUsers = () => getCatalogData(CATALOG_KEYS.demoUsers, []);

export async function getFavorites(userId) {
  if (!userId) {
    return [];
  }

  const all = await getCatalogData(CATALOG_KEYS.favorites, {});
  const entry = all && typeof all === 'object' ? all[userId] : null;
  const favorites = entry?.favorites;
  return Array.isArray(favorites) ? favorites : [];
}

export async function toggleFavorite(userId, bookId) {
  if (!userId) {
    throw new Error('Un utilisateur connecté est requis pour gérer les favoris.');
  }

  const storedFavorites = await getCatalogData(CATALOG_KEYS.favorites, {});
  const all = storedFavorites && typeof storedFavorites === 'object' ? storedFavorites : {};
  const entry = all[userId] || {};
  const currentFavorites = Array.isArray(entry.favorites) ? entry.favorites : [];
  const favorites = currentFavorites.includes(bookId)
    ? currentFavorites.filter((id) => id !== bookId)
    : [...currentFavorites, bookId];

  await setCatalogData(CATALOG_KEYS.favorites, {
    ...all,
    [userId]: { ...entry, favorites },
  });
  return favorites;
}