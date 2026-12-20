import * as Crypto from 'expo-crypto';
import { loadData, saveData } from './storage';

const USERS_KEY = 'users';

async function hashPassword(password, salt) {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    salt + password
  );
}

function toPublicUser({ id, fullName, email }) {
  return { id, fullName, email };
}

export async function registerUser(fullName, email, password) {
  const users = await loadData(USERS_KEY, []);
  const cleanEmail = email.trim().toLowerCase();

  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('Cet email est déjà utilisé.');
  }

  const salt = Crypto.randomUUID();
  const passwordHash = await hashPassword(password, salt);
  const user = {
    id: Crypto.randomUUID(),
    fullName: fullName.trim(),
    email: cleanEmail,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  await saveData(USERS_KEY, [...users, user]);
  return toPublicUser(user);
}

export async function loginUser(email, password) {
  const users = await loadData(USERS_KEY, []);
  const cleanEmail = email.trim().toLowerCase();
  const user = users.find((u) => u.email === cleanEmail);

  if (!user) {
    throw new Error('Email ou mot de passe incorrect.');
  }

  const hash = await hashPassword(password, user.salt);
  if (hash !== user.passwordHash) {
    throw new Error('Email ou mot de passe incorrect.');
  }

  return toPublicUser(user);
}