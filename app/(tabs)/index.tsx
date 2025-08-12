import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Video, ResizeMode } from 'expo-av';

import { useRouter } from 'expo-router';

export default function IndexScreen() {
  const router = useRouter();

  const handleNext = () => {
    router.push('/info');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sukoon</Text>
      <Text style={styles.subtitle}>Calm in your pocket</Text>

      <Video
        source={require('../../assets/videos/Mush-Love23.mp4')}
        rate={1.0}
        volume={1.0}
        isMuted={false}
       resizeMode={ResizeMode.COVER}


        shouldPlay
        isLooping
        style={styles.video}
        useNativeControls={false}
      />

      <View style={styles.buttonContainer}>
        <Button title="Next" onPress={handleNext} color="#e11d48" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 80,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#e11d48',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
    color: '#6b7280',
  },
  video: {
    width: '90%',
    height: 300,
    borderRadius: 16,
    overflow: 'hidden',
  },
  buttonContainer: {
    marginTop: 30,
    width: '50%',
  },
});
