import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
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

    if (password.length < 8) {
      setClientError('Password must be at least 8 characters.');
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
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Ionicons name="person-add-outline" size={28} color="#10B981" />
        </View>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Start tracking your gigs and earnings</Text>
      </View>

      <View style={styles.card}>
        {displayedError ? (
          <View style={styles.errorBanner}>
            <Ionicons name="alert-circle-outline" size={18} color="#FCA5A5" />
            <Text style={styles.errorText}>{displayedError}</Text>
          </View>
        ) : null}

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
          placeholder="At least 8 characters"
          secureTextEntry
          autoCapitalize="none"
        />

        <View style={styles.btnWrapper}>
          <CustomButton
            title={loading ? 'Registering...' : 'Register'}
            onPress={handleRegister}
            disabled={loading}
          />
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.footerText}>Already have an account? </Text>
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
    backgroundColor: '#0F172A',
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 6,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(248, 113, 113, 0.35)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  btnWrapper: {
    marginTop: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  link: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '600',
  },
});