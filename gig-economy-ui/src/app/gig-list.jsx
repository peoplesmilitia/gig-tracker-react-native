import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useGigs } from '../context/GigsContext';

export default function GigListScreen() {
  const { gigs, loading, error } = useGigs();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardValue}>${Number(item.value).toFixed(2)}</Text>
      </View>
      <Text style={styles.cardCategory}>{item.category}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.cardDate}>{item.date}</Text>
        <Text style={styles.cardRating}>Rating: {item.rating}/5</Text>
      </View>
      {item.notes ? <Text style={styles.cardNotes}>{item.notes}</Text> : null}
    </View>
  );

  if (loading && gigs.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.statusText}>Loading records...</Text>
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

  return (
    <View style={styles.container}>
      <FlatList
        data={gigs}
        keyExtractor={(item, index) => (item.id ? item.id.toString() : index.toString())}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <Text style={styles.statusText}>No gig records found.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    flex: 1,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  cardCategory: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 8,
    marginTop: 4,
  },
  cardDate: {
    fontSize: 12,
    color: '#94a3b8',
  },
  cardRating: {
    fontSize: 12,
    color: '#0284c7',
    fontWeight: '600',
  },
  cardNotes: {
    fontSize: 13,
    color: '#475569',
    marginTop: 6,
    fontStyle: 'italic',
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