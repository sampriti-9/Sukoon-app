// app/tabs/mood.tsx
import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Mood() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const handleContinue = () => {
    if (!selectedMood) {
      alert('Please select a mood!');
      return;
    }
    router.push('/home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How are you feeling today?</Text>

      <View style={styles.emojiContainer}>
        {['😄', '🙂', '😐', '😔', '😢'].map((emoji) => (
          <Pressable
            key={emoji}
            onPress={() => setSelectedMood(emoji)}
            style={[
              styles.emojiButton,
              selectedMood === emoji && styles.selectedEmoji,
            ]}
          >
            <Text style={styles.emoji}>{emoji}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.continueButton} onPress={handleContinue}>
        <Text style={styles.continueText}>Continue →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e11d48',
    marginBottom: 30,
  },
  emojiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    marginBottom: 30,
  },
  emojiButton: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  selectedEmoji: {
    backgroundColor: '#e11d48',
  },
  emoji: {
    fontSize: 32,
  },
  continueButton: {
    backgroundColor: '#e11d48',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  continueText: {
    color: '#fff',
    fontSize: 18,
  },
});
