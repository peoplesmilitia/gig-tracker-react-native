import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useGigs } from '../context/GigsContext';
import MetricCard from '../components/MetricCard';

export default function GigMetricsScreen() {
  const { gigs, loading, error } = useGigs();

  if (loading && gigs.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.statusText}>Calculating metrics...</Text>
      </View>
    );
  }

  if (error && gigs.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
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
      <Text style={styles.title}>Performance Metrics</Text>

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
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#0f172a',
  },
  grid: {
    gap: 12,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  statusText: {
    marginTop: 8,
    fontSize: 15,
    color: '#64748b',
  },
  errorText: {
    fontSize: 15,
    color: '#dc2626',
    textAlign: 'center',
  },
});