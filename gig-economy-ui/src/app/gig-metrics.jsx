import { useState, useCallback } from 'react';
import { StyleSheet, Text, View, ScrollView, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import MetricCard from '../components/MetricCard';

export default function GigMetricsScreen() {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMetricsData = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('http://10.0.2.2:4000/sample-entries');
      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }
      const data = await response.json();
      setGigs(data.records || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchMetricsData();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  const totalEntries = gigs.length;
  const totalValue = gigs.reduce((sum, item) => sum + (Number(item.value) || 0), 0);
  const averageValue = totalEntries > 0 ? (totalValue / totalEntries).toFixed(2) : '0.00';

  const ratedGigs = gigs.filter((item) => item.rating != null);
  const averageRating = ratedGigs.length > 0
    ? (ratedGigs.reduce((sum, item) => sum + Number(item.rating), 0) / ratedGigs.length).toFixed(1)
    : 'N/A';

  const highestValue = totalEntries > 0
    ? Math.max(...gigs.map((item) => Number(item.value) || 0)).toFixed(2)
    : '0.00';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Gig Metrics & Summary</Text>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <View style={styles.cardContainer}>
        <MetricCard title="Total Entries" value={totalEntries} />
        <MetricCard title="Total Earnings" value={`$${totalValue.toFixed(2)}`} />
        <MetricCard title="Average Shift Value" value={`$${averageValue}`} />
        <MetricCard title="Highest-Value Gig" value={`$${highestValue}`} />
        <MetricCard title="Average Rating" value={averageRating !== 'N/A' ? `${averageRating} / 5` : 'N/A'} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  cardContainer: {
    gap: 4,
  },
  errorText: {
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 12,
  },
});