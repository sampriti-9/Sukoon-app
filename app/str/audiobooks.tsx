import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Alert,
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const APPS = [
  {
    name: 'Audible',
    rating: 4.6,
    downloads: '100M+ downloads',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.audible.application',
    packageName: 'com.audible.application',
  },
  {
    name: 'Kuku FM',
    rating: 4.3,
    downloads: '10M+ downloads',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=audio.books.podcasts.kukufm',
    packageName: 'audio.books.podcasts.kukufm',
  },
];

export default function App() {
  const handleRedirect = async (app: typeof APPS[number]) => {
    try {
      const canOpen = await Linking.canOpenURL(`market://details?id=${app.packageName}`);
      if (canOpen) {
        Linking.openURL(`market://details?id=${app.packageName}`);
      } else {
        Linking.openURL(app.playStoreUrl);
      }
    } catch {
      Alert.alert('Error', 'Unable to open the app or store.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📚 Audio Learning Apps</Text>
      {APPS.map((app, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.info}>
            <Text style={styles.name}>{app.name}</Text>
            <Text style={styles.details}>⭐ {app.rating} | {app.downloads}</Text>
            <TouchableOpacity style={styles.button} onPress={() => handleRedirect(app)}>
              <Ionicons name="arrow-forward-circle" size={20} color="#fff" />
              <Text style={styles.buttonText}>Redirect</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f7ff',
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
    color: '#777',
    marginVertical: 4,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5d8ee8',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '500',
  },
});
