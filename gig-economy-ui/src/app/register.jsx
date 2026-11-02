import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';

export default function RegisterScreen() {
  const router = useRouter();
  const { register, loading, error, clearError } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clientError, setClientError] = useState('');

  const handleRegister = async () => {
    setClientError('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setClientError('All fields are required.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setClientError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setClientError('Password must be at least 6 characters.');
      return;
    }

    const result = await register(name.trim(), email.trim(), password);
    if (result.success) {
      router.replace('/');
    }
  };

  const displayedError = clientError || error;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      {displayedError ? <Text style={styles.errorText}>{displayedError}</Text> : null}

      <InputField
        label="Name"
        value={name}
        onChangeText={(text) => {
          setName(text);
          setClientError('');
          clearError();
        }}
        placeholder="Enter your name"
      />

      <InputField
        label="Email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setClientError('');
          clearError();
        }}
        placeholder="Enter email"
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
        placeholder="At least 6 characters"
        secureTextEntry
        autoCapitalize="none"
      />

      <CustomButton
        title={loading ? 'Registering...' : 'Register'}
        onPress={handleRegister}
        disabled={loading}
      />

      <View style={styles.row}>
        <Text>Already have an account? </Text>
        <Text style={styles.link} onPress={() => router.push('/login')}>
          Login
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