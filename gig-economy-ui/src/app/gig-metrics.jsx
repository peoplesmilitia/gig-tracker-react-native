import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGigs } from '../context/GigsContext';
import MetricCard from '../components/MetricCard';

export default function GigMetricsScreen() {
  const { gigs, loading, error } = useGigs();

  if (loading && gigs.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.statusText}>Calculating metrics...</Text>
      </View>
    );
  }

  if (error && gigs.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <View style={styles.errorBanner}>
          <Ionicons name="alert-circle-outline" size={20} color="#FCA5A5" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </View>
    );
  }

  const totalGigs = gigs.length;

  const totalEarnings = gigs.reduce((sum, item) => sum + (Number(item.value) || 0), 0);

  const averageRating =
    totalGigs > 0
      ? (gigs.reduce((sum, item) => sum + (Number(item.rating) || 0), 0) / totalGigs).toFixed(1)
      : '0.0';

  const highestValue =
    totalGigs > 0
      ? Math.max(...gigs.map((item) => Number(item.value) || 0)).toFixed(2)
      : '0.00';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Performance Metrics</Text>
        <Text style={styles.subtitle}>Snapshot of your logged gig activity</Text>
      </View>

      <View style={styles.grid}>
        <MetricCard
          title="Total Gigs"
          value={totalGigs.toString()}
          subtitle="Completed records"
        />

        <MetricCard
          title="Total Earnings"
          value={`$${totalEarnings.toFixed(2)}`}
          subtitle="All-time earnings"
        />

        <MetricCard
          title="Average Rating"
          value={`${averageRating} / 5`}
          subtitle="Customer feedback"
        />

        <MetricCard
          title="Highest Gig"
          value={`$${highestValue}`}
          subtitle="Single top entry"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  grid: {
    gap: 12,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 20,
  },
  statusText: {
    marginTop: 10,
    fontSize: 15,
    color: '#94A3B8',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(248, 113, 113, 0.35)',
    padding: 14,
    borderRadius: 12,
  },
  errorText: {
    fontSize: 14,
    color: '#FCA5A5',
    fontWeight: '500',
  },
});