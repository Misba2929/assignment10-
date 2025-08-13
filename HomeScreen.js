import { View, Text, Button, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useMood } from '../context/MoodContext';

export default function HomeScreen() {
  const { moodEntries } = useMood();
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Button title="Log Another Mood" onPress={() => router.push('/log-mood')} />

      <FlatList
        data={moodEntries}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ marginTop: 10 }}>
            <Text>Mood: {item.mood}</Text>
            <Text>Note: {item.note}</Text>
            <Text>Date: {item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}