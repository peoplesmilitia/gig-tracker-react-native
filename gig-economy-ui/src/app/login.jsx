import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';

export default function LoginScreen() {
  const router = useRouter();
  const { login, loading, error, clearError } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clientError, setClientError] = useState('');

  const handleLogin = async () => {
    setClientError('');

    if (!email.trim() || !password.trim()) {
      setClientError('Please enter both email and password.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setClientError('Please enter a valid email address.');
      return;
    }

    const result = await login(email.trim(), password);
    if (result.success) {
      router.replace('/');
    }
  };

  const displayedError = clientError || error;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {displayedError ? <Text style={styles.errorText}>{displayedError}</Text> : null}

      <InputField
        label="Email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setClientError('');
          clearError();
        }}
        placeholder="student1@example.com"
        autoCapitalize="none"
      />

      <InputField
        label="Password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setClientError('');
          clearError();
        }}
        placeholder="Enter password"
        secureTextEntry
        autoCapitalize="none"
      />

      <CustomButton
        title={loading ? 'Logging in...' : 'Login'}
        onPress={handleLogin}
        disabled={loading}
      />

      <View style={styles.row}>
        <Text>Need an account? </Text>
        <Text style={styles.link} onPress={() => router.push('/register')}>
          Register
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#0f172a',
  },
  errorText: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  link: {
    color: '#0284c7',
    fontWeight: '600',
  },
});