import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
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
        <View style={styles.avatar}>
          <Ionicons name="person-outline" size={24} color="#10B981" />
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.name}>{user?.name || 'User'}</Text>
          {user?.email ? <Text style={styles.email}>{user.email}</Text> : null}
        </View>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statsHeader}>
          <Text style={styles.statsTitle}>Overview</Text>
          <Ionicons name="analytics-outline" size={18} color="#10B981" />
        </View>
        <View style={styles.statsRow}>
          <View>
            <Text style={styles.statValue}>{loading ? '...' : gigs.length}</Text>
            <Text style={styles.statLabel}>Total Records</Text>
          </View>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Active</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <CustomButton
          title="New Gig Entry"
          onPress={() => router.push('/gig-entry')}
        />
        <View style={styles.spacer} />
        <CustomButton
          title="Gig Photo Documentation"
          variant="secondary"
          onPress={() => router.push('/gig-documentation')}
        />
        <View style={styles.spacer} />
        <CustomButton
          title="Logout"
          variant="secondary"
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
    backgroundColor: '#0F172A',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 13,
    color: '#94A3B8',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 2,
  },
  email: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  statsCard: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 20,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  statsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10B981',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  statLabel: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6EE7B7',
  },
  buttonContainer: {
    marginTop: 'auto',
    marginBottom: 20,
  },
  spacer: {
    height: 10,
  },
});