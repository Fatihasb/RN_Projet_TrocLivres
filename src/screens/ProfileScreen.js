import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { colors, formStyles } from '../utils/theme';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  return (
    <View style={[formStyles.container, { alignItems: 'stretch' }]}>
      <Text style={formStyles.title}>{user.fullName}</Text>
      <Text style={{ textAlign: 'center', color: colors.muted, marginBottom: 24 }}>{user.email}</Text>
      <TouchableOpacity style={formStyles.button} onPress={signOut}>
        <Text style={formStyles.buttonText}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}