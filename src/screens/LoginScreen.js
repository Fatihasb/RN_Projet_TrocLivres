import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validators';
import { colors, formStyles } from '../utils/theme';

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    if (!validateEmail(email)) {
      setError('Adresse email invalide.');
      return;
    }
    if (!validatePassword(password)) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await signIn(email, password);
    } catch (e) {
      setError(e.message);
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={formStyles.container} keyboardShouldPersistTaps="handled">
        <Text style={formStyles.title}>TrocLivres Campus</Text>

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
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error !== '' && <Text style={formStyles.error}>{error}</Text>}

        <TouchableOpacity style={formStyles.button} onPress={handleLogin} disabled={submitting}>
          {submitting ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={formStyles.buttonText}>Se connecter</Text>
          )}
        </TouchableOpacity>

        <Text style={formStyles.link} onPress={() => navigation.navigate('Register')}>
          Pas de compte ? S'inscrire
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}