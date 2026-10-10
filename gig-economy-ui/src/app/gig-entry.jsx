import { useState } from 'react';
import { StyleSheet, Text, ScrollView, Keyboard, View } from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';

export default function GigEntryScreen() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [value, setValue] = useState('');
  const [duration, setDuration] = useState('');
  
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleSave = () => {
    Keyboard.dismiss();
    setSuccessMessage('');
    
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title / Platform is required.';
    }

    if (!category.trim()) {
      newErrors.category = 'Category is required.';
    }

    if (!value.trim()) {
      newErrors.value = 'Value is required.';
    } else if (isNaN(value) || Number(value) < 0) {
      newErrors.value = 'Value must be a valid non-negative number.';
    }

    if (!duration.trim()) {
      newErrors.duration = 'Duration is required.';
    } else if (isNaN(duration) || Number(duration) <= 0) {
      newErrors.duration = 'Duration must be a valid positive number.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSuccessMessage('Gig entry submitted successfully!');
    setTitle('');
    setCategory('');
    setValue('');
    setDuration('');

    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>New Gig Entry</Text>

      {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}

      <View style={styles.fieldContainer}>
        <InputField 
          label="Title / Platform" 
          placeholder="e.g. Lunch delivery" 
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (errors.title) setErrors((prev) => ({ ...prev, title: null }));
          }}
        />
        {errors.title ? <Text style={styles.fieldError}>{errors.title}</Text> : null}
      </View>

      <View style={styles.fieldContainer}>
        <InputField 
          label="Category" 
          placeholder="e.g. Food Delivery" 
          value={category}
          onChangeText={(text) => {
            setCategory(text);
            if (errors.category) setErrors((prev) => ({ ...prev, category: null }));
          }}
        />
        {errors.category ? <Text style={styles.fieldError}>{errors.category}</Text> : null}
      </View>

      <View style={styles.fieldContainer}>
        <InputField 
          label="Value ($)" 
          placeholder="0.00" 
          keyboardType="numeric"
          value={value}
          onChangeText={(text) => {
            setValue(text);
            if (errors.value) setErrors((prev) => ({ ...prev, value: null }));
          }}
        />
        {errors.value ? <Text style={styles.fieldError}>{errors.value}</Text> : null}
      </View>

      <View style={styles.fieldContainer}>
        <InputField 
          label="Duration (mins)" 
          placeholder="0" 
          keyboardType="numeric"
          value={duration}
          onChangeText={(text) => {
            setDuration(text);
            if (errors.duration) setErrors((prev) => ({ ...prev, duration: null }));
          }}
        />
        {errors.duration ? <Text style={styles.fieldError}>{errors.duration}</Text> : null}
      </View>

      <CustomButton 
        title="Submit Entry" 
        onPress={handleSave} 
        variant="primary"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  fieldContainer: {
    marginBottom: 4,
  },
  fieldError: {
    color: '#FF3B30',
    fontSize: 12,
    marginTop: -10,
    marginBottom: 12,
    fontWeight: '500',
  },
  successText: {
    color: '#34C759',
    backgroundColor: '#D1FAD7',
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
});