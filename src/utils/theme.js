import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#1F4E79',
  background: '#F5F7FA',
  text: '#222222',
  muted: '#666666',
  error: '#C0392B',
  white: '#FFFFFF',
  border: '#CCCCCC',
};

export const formStyles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background },
  title: { fontSize: 28, fontWeight: 'bold', color: colors.primary, textAlign: 'center', marginBottom: 24 },
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 16 },
  button: { backgroundColor: colors.primary, padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: 'bold' },
  error: { color: colors.error, marginBottom: 8, textAlign: 'center' },
  link: { color: colors.primary, textAlign: 'center', marginTop: 16 },
});