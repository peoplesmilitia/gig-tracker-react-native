import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { gigApi } from '../lib/api';
import { useAuth } from './AuthContext';

const GigsContext = createContext(null);

export function GigsProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchGigs = useCallback(async () => {
    if (!token) return;

    try {
      setLoading(true);
      setError('');
      const data = await gigApi.getEntries(token);
      setGigs(data.records || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchGigs();
    } else {
      setGigs([]);
      setError('');
    }
  }, [isAuthenticated, fetchGigs]);

  const addGig = async (entryData) => {
    try {
      const newGig = await gigApi.createEntry(entryData, token);
      const record = newGig.record || newGig;
      setGigs((prevGigs) => [record, ...prevGigs]);
      return { success: true, data: record };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const value = {
    gigs,
    loading,
    error,
    fetchGigs,
    addGig,
  };

  return <GigsContext.Provider value={value}>{children}</GigsContext.Provider>;
}

export function useGigs() {
  const context = useContext(GigsContext);
  if (!context) {
    throw new Error('useGigs must be used within a GigsProvider');
  }
  return context;
}