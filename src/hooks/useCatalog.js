import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getBooks,
  getDemoUsers,
  getFavorites,
  toggleFavorite as toggleFavoriteForUser,
} from '../services/storage';
import { ensureSeed } from '../services/seed';
import { normalize } from '../utils/normalize';

export function useCatalog(userId) {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      await ensureSeed();
      const [nextBooks, nextUsers, nextFavorites] = await Promise.all([
        getBooks(),
        getDemoUsers(),
        getFavorites(userId),
      ]);
      setBooks(nextBooks);
      setUsers(nextUsers);
      setFavorites(nextFavorites);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Impossible de charger le catalogue.');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) {
        return load();
      }
      return undefined;
    });
    return () => {
      active = false;
    };
  }, [load]);

  const subjects = useMemo(
    () => [...new Set(books.map((item) => item.subject))].sort(),
    [books],
  );
  const filtered = useMemo(() => {
    const normalizedQuery = normalize(query);
    return books.filter((item) =>
      (!normalizedQuery ||
        normalize(item.title).includes(normalizedQuery) ||
        normalize(item.author).includes(normalizedQuery)) &&
      (!subject || item.subject === subject) &&
      (!onlyAvailable || item.isAvailable) &&
      (!onlyFavorites || favorites.includes(item.id))
    );
  }, [books, query, subject, onlyAvailable, onlyFavorites, favorites]);

  const toggleFavorite = async (bookId) => {
    try {
      const nextFavorites = await toggleFavoriteForUser(userId, bookId);
      setFavorites(nextFavorites);
      setError('');
    } catch (toggleError) {
      setError(toggleError instanceof Error ? toggleError.message : 'Impossible de modifier ce favori.');
    }
  };
  const ownerOf = (id) => users.find((item) => item.id === id) || null;
  const hasFilters = Boolean(query || subject || onlyAvailable || onlyFavorites);
  const reset = () => {
    setQuery('');
    setSubject('');
    setOnlyAvailable(false);
    setOnlyFavorites(false);
  };

  return {
    books: filtered,
    total: books.length,
    studentCount: users.length,
    loading,
    error,
    load,
    subjects,
    favorites,
    toggleFavorite,
    ownerOf,
    query,
    setQuery,
    subject,
    setSubject,
    onlyAvailable,
    setOnlyAvailable,
    onlyFavorites,
    setOnlyFavorites,
    hasFilters,
    reset,
  };
}
