import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import DashboardScreen from './src/screens/DashboardScreen';
import GigEntryScreen from './src/screens/GigEntryScreen';
import GigMetricsScreen from './src/screens/GigMetricsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Entry':
        return <GigEntryScreen onNavigate={setCurrentScreen} />;
      case 'Metrics':
        return <GigMetricsScreen onNavigate={setCurrentScreen} />;
      case 'Dashboard':
      default:
        return <DashboardScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      {renderScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});