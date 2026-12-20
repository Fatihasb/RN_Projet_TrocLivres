import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#1F4E79',
  background: '#F5F7FA',
  text: '#222222',
  textSecondary: '#7F7F7F',
  muted: '#666666',
  error: '#C0392B',
  white: '#FFFFFF',
  border: '#CCCCCC',
  card: '#F2F2F2',
  thumbnail: '#BFBFBF',
  success: '#047857',
  danger: '#DC2626',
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