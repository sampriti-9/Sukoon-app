import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

const DATA = {
  bollywood: [
    {
      name: 'Tiger 4',
      actors: 'Salman Khan, Katrina Kaif',
      date: 'August 15, 2025',
    },
    {
      name: 'Dunki 2',
      actors: 'Shah Rukh Khan, Taapsee Pannu',
      date: 'October 2, 2025',
    },
  ],
  hollywood: [
    {
      name: 'Deadpool 3',
      actors: 'Ryan Reynolds, Hugh Jackman',
      date: 'July 25, 2025',
    },
    {
      name: 'Avatar 3',
      actors: 'Sam Worthington, Zoe Saldana',
      date: 'December 19, 2025',
    },
  ],
};

export default function App() {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>🍿 Upcoming Movies</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.group}>🇮🇳 Bollywood</Text>
        {DATA.bollywood.map((movie) => (
          <View key={movie.name} style={styles.box}>
            <Text style={styles.name}>🎬 {movie.name}</Text>
            <Text style={styles.info}>🌟 {movie.actors}</Text>
            <Text style={styles.info}>🗓️ {movie.date}</Text>
          </View>
        ))}

        <Text style={styles.group}>🇺🇸 Hollywood</Text>
        {DATA.hollywood.map((movie) => (
          <View key={movie.name} style={styles.box}>
            <Text style={styles.name}>🎬 {movie.name}</Text>
            <Text style={styles.info}>🌟 {movie.actors}</Text>
            <Text style={styles.info}>🗓️ {movie.date}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fdfdfd',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#222',
    textAlign: 'center',
  },
  group: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#444',
    marginTop: 10,
    marginBottom: 8,
  },
  box: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
    elevation: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
    color: '#000',
  },
  info: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
});
