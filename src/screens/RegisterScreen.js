import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validators';
import { colors, formStyles } from '../utils/theme';

export default function RegisterScreen({ navigation }) {
  const { signUp } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister() {
    if (fullName.trim().length < 2) {
      setError('Veuillez saisir votre nom complet.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Adresse email invalide.');
      return;
    }
    if (!validatePassword(password)) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (password !== confirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await signUp(fullName, email, password);
    } catch (e) {
      setError(e.message);
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={formStyles.container} keyboardShouldPersistTaps="handled">
        <Text style={formStyles.title}>Créer un compte</Text>

        <TextInput style={formStyles.input} placeholder="Nom complet" value={fullName} onChangeText={setFullName} />
        <TextInput
          style={formStyles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={formStyles.input}
          placeholder="Mot de passe (8 caractères minimum)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInput
          style={formStyles.input}
          placeholder="Confirmer le mot de passe"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
        />

        {error !== '' && <Text style={formStyles.error}>{error}</Text>}

        <TouchableOpacity style={formStyles.button} onPress={handleRegister} disabled={submitting}>
          {submitting ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={formStyles.buttonText}>S'inscrire</Text>
          )}
        </TouchableOpacity>

        <Text style={formStyles.link} onPress={() => navigation.goBack()}>
          Déjà un compte ? Se connecter
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}