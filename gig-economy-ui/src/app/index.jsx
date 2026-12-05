import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useGigs } from '../context/GigsContext';
import CustomButton from '../components/CustomButton';

export default function DashboardScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { gigs, loading } = useGigs();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.name}>{user?.name || 'User'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Overview</Text>
        <Text style={styles.statsText}>
          Total Records: {loading ? 'Loading...' : gigs.length}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <CustomButton
          title="New Gig Entry"
          onPress={() => router.push('/gig-entry')}
        />
        <View style={{ height: 10 }} />
        <CustomButton
          title="Gig Photo Documentation"
          onPress={() => router.push('/gig-documentation')}
        />
        <View style={{ height: 10 }} />
        <CustomButton
          title="Logout"
          onPress={handleLogout}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  card: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 14,
    color: '#64748b',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  email: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  statsCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#0f172a',
  },
  statsText: {
    fontSize: 15,
    color: '#334155',
  },
  buttonContainer: {
    marginTop: 'auto',
    marginBottom: 20,
  },
});