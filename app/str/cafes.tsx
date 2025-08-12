import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CAFES = [
  {
    name: 'Pavilion Cafe',
    rating: '4.5 Stars',
    status: 'Open',
    location: 'Rasayani',
    mapsQuery: 'Pavilion Cafe Rasayani',
  },
  {
    name: 'Social Bistro Cafe',
    rating: '4.8 Stars',
    status: 'Open',
    location: 'Panvel',
    mapsQuery: 'Social Bistro Cafe Panvel',
  },
];

export default function App() {
  const handleGetDirections = async (query: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Unable to open Google Maps.');
      }
    } catch {
      Alert.alert('Error', 'Something went wrong while trying to open directions.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>☕ Cafes Near Me</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {CAFES.map((cafe, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.name}>{cafe.name}</Text>
              <Text style={styles.details}>⭐ {cafe.rating}</Text>
              <Text style={styles.details}>🟢 {cafe.status}</Text>
              <Text style={styles.details}>📍 {cafe.location}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => handleGetDirections(cafe.mapsQuery)}
              >
                <Ionicons name="navigate" size={20} color="#fff" />
                <Text style={styles.buttonText}>Get Directions</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfdfd',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1b1b1b',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 20,
    elevation: 5,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  details: {
    fontSize: 14,
    color: '#555',
    marginVertical: 2,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f78e2c',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '500',
  },
});
