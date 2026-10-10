import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function EntryScreen() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [value, setValue] = useState('');
  const [rating, setRating] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = () => {
    setError('');
    setSuccessMessage('');

    if (!title.trim() || !category.trim() || !value.trim() || !rating.trim()) {
      setError('Please fill out all required fields.');
      return;
    }

    if (isNaN(value) || Number(value) <= 0) {
      setError('Value must be a valid positive number.');
      return;
    }

    const ratingNum = Number(rating);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      setError('Rating must be a number between 1 and 5.');
      return;
    }

    setSuccessMessage('Gig successfully submitted!');

    setTitle('');
    setCategory('');
    setValue('');
    setRating('');
    setNotes('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Gig Entry</Text>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}

      <Text style={styles.label}>Title *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Downtown delivery"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Category *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Delivery"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={styles.label}>Value ($) *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 24.50"
        keyboardType="numeric"
        value={value}
        onChangeText={setValue}
      />

      <Text style={styles.label}>Rating (1-5) *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 4"
        keyboardType="numeric"
        value={rating}
        onChangeText={setRating}
      />

      <Text style={styles.label}>Notes (Optional)</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Add any extra notes here..."
        multiline
        value={notes}
        onChangeText={setNotes}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit Gig</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: '#333',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#ff3b30',
    marginBottom: 12,
    fontWeight: '600',
  },
  successText: {
    color: '#28a745',
    marginBottom: 12,
    fontWeight: '600',
  },
});