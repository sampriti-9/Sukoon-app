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

const COMMUNITIES = [
  {
    name: 'Book Community',
    members: '100+ members',
    activity: 'Active on weekends',
  },
  {
    name: 'BGMI Gaming Community',
    members: '500+ members',
    activity: 'Active Daily',
  },
  {
    name: 'Music Community',
    members: '50+ members',
    activity: 'Active Daily',
  },
];

const WHATSAPP_GROUP_LINK = 'https://chat.whatsapp.com/CXgw5Xkk4jj76SDItLc888';

export default function App() {
  const handleRedirect = async () => {
    try {
      const supported = await Linking.canOpenURL(WHATSAPP_GROUP_LINK);
      if (supported) {
        Linking.openURL(WHATSAPP_GROUP_LINK);
      } else {
        Alert.alert('Error', 'WhatsApp is not installed or cannot open the link.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong while trying to open the link.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🤝 Join Our Communities</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {COMMUNITIES.map((community, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.name}>{community.name}</Text>
              <Text style={styles.details}>👥 {community.members}</Text>
              <Text style={styles.details}>⏰ {community.activity}</Text>
              <TouchableOpacity style={styles.button} onPress={handleRedirect}>
                <Ionicons name="logo-whatsapp" size={20} color="#fff" />
                <Text style={styles.buttonText}>Request Access</Text>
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
    marginVertical: 2,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#25D366',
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
