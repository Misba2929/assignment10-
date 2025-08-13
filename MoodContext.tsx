// context/MoodContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type MoodEntry = {
  id: string;
  date: string;
  mood: string;
  note?: string;
};

type MoodContextType = {
  moodEntries: MoodEntry[];
  addMood: (mood: string, note?: string) => Promise<void>;
  loadMoods: () => Promise<void>;
};

const MoodContext = createContext<MoodContextType | undefined>(undefined);

export const MoodProvider = ({ children }: { children: ReactNode }) => {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);

  const loadMoods = async () => {
    try {
      const stored = await AsyncStorage.getItem('moods');
      if (stored) {
        setMoodEntries(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading moods:', error);
    }
  };

  const addMood = async (mood: string, note?: string) => {
    try {
      const newEntry: MoodEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        mood,
        note,
      };

      const updated = [newEntry, ...moodEntries.filter(m => m.date !== newEntry.date)];
      setMoodEntries(updated);
      await AsyncStorage.setItem('moods', JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving mood:', error);
    }
  };

  useEffect(() => {
    loadMoods();
  }, []);

  return (
    <MoodContext.Provider value={{ moodEntries, addMood, loadMoods }}>
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
};
