import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function ExerciseScreen() {
  const [showJumpingJacks, setShowJumpingJacks] = useState(true);
  const [showPushUps, setShowPushUps] = useState(true);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>🏋️ Exercise</Text>

      {/* Jumping Jacks */}
      <View style={styles.card}>
        {showJumpingJacks && (
          <Image
            source={{
              uri: 'https://artimg.gympik.com/articles/wp-content/uploads/2020/02/jumping-jacks-gif-5.gif',
            }}
            style={styles.image}
          />
        )}
        <Text style={styles.label}>Jumping Jacks</Text>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => setShowJumpingJacks(!showJumpingJacks)}
        >
          <Ionicons
            name={showJumpingJacks ? 'pause-circle' : 'play-circle'}
            size={24}
            color="#fff"
          />
          <Text style={styles.playButtonText}>
            {showJumpingJacks ? 'Pause' : 'Play'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Push Ups */}
      <View style={styles.card}>
        {showPushUps && (
          <Image
            source={{
              uri: 'https://i.pinimg.com/originals/fd/bb/09/fdbb092b58863e5c86fdb8bb1411fcea.gif',
            }}
            style={styles.image}
          />
        )}
        <Text style={styles.label}>Push Ups</Text>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => setShowPushUps(!showPushUps)}
        >
          <Ionicons
            name={showPushUps ? 'pause-circle' : 'play-circle'}
            size={24}
            color="#fff"
          />
          <Text style={styles.playButtonText}>
            {showPushUps ? 'Pause' : 'Play'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    backgroundColor: '#f0f6ff',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1b1b1b',
    marginBottom: 30,
    textAlign: 'center',
  },
  card: {
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 16,
    elevation: 4,
    marginHorizontal: 16,
  },
  image: {
    width: SCREEN_WIDTH - 60,
    height: 250,
    borderRadius: 12,
    alignSelf: 'center',
  },
  label: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  playButton: {
    marginTop: 10,
    flexDirection: 'row',
    backgroundColor: '#5d8ee8',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'center',
    alignItems: 'center',
  },
  playButtonText: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: '500',
    fontSize: 16,
  },
});
