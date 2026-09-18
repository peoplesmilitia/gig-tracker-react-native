import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

//  This renders a customizable button that handles user taps
export default function CustomButton({ title, onPress, variant = 'primary' }) {
  const isSecondary = variant === 'secondary';

  return (
    <TouchableOpacity
      style={[styles.button, isSecondary && styles.secondaryButton]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, isSecondary && styles.secondaryText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// This sets up the main button layout and changes the background and text colors for secondary buttons
const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#e2e8f0',
  },
  text: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryText: {
    color: '#1e293b',
  },
});