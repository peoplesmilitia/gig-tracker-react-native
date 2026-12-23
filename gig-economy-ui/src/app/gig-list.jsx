import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGigs } from '../context/GigsContext';

export default function GigListScreen() {
  const { gigs, loading, error } = useGigs();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.cardValue}>${Number(item.value).toFixed(2)}</Text>
      </View>

      <View style={styles.badgeRow}>
        <View style={styles.categoryBadge}>
          <Text style={styles.cardCategory}>{item.category}</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.metaItem}>
          <Ionicons name="calendar-outline" size={14} color="#64748B" />
          <Text style={styles.cardDate}>{item.date}</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="star" size={14} color="#F59E0B" />
          <Text style={styles.cardRating}>{item.rating}/5</Text>
        </View>
      </View>

      {item.notes ? <Text style={styles.cardNotes}>{item.notes}</Text> : null}
    </View>
  );

  if (loading && gigs.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.statusText}>Loading records...</Text>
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

  return (
    <View style={styles.container}>
      <FlatList
        data={gigs}
        keyExtractor={(item, index) => (item.id ? item.id.toString() : index.toString())}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.listContent,
          gigs.length === 0 && styles.emptyListContent,
        ]}
        ListHeaderComponent={
          gigs.length > 0 ? (
            <View style={styles.header}>
              <Text style={styles.heading}>Gig History</Text>
              <Text style={styles.subheading}>
                {gigs.length} {gigs.length === 1 ? 'record' : 'records'} logged
              </Text>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <Ionicons name="document-text-outline" size={40} color="#475569" />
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
    backgroundColor: '#0F172A',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  header: {
    marginBottom: 14,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: 0.2,
  },
  subheading: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    flex: 1,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#10B981',
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  categoryBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  cardCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6EE7B7',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  cardDate: {
    fontSize: 12,
    color: '#94A3B8',
  },
  cardRating: {
    fontSize: 12,
    color: '#FCD34D',
    fontWeight: '600',
  },
  cardNotes: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 10,
    fontStyle: 'italic',
    lineHeight: 18,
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