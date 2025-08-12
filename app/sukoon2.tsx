import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router'; // ✅ Import router

const Sukoon2 = () => {
  const router = useRouter(); // ✅ Get router instance

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FFE0E9" barStyle="dark-content" />
      <Text style={styles.title}>Sukoon 🌷</Text>

      <View style={styles.boxContainer}>
        {/* Stress Relief */}
        <TouchableOpacity style={styles.box} onPress={() => router.push('../stressrel')}>
          <Image
            source={require('../assets/images/Stress.png')} // ✅ Adjust path since we're in app/
            style={styles.emojiImage}
          />
          <Text style={styles.boxText}>Stress Relief</Text>
        </TouchableOpacity>

        {/* Journals */}
        <TouchableOpacity style={styles.box} onPress={() => router.push('../journals')}>
          <Image
            source={require('../assets/images/journal.png')} // ✅ Adjust path
            style={styles.emojiImage}
          />
          <Text style={styles.boxText}>Journals</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#e11d48',
    marginBottom: 30,
  },
  boxContainer: {
    width: '90%',
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  box: {
    backgroundColor: '#FFB6C1',
    width: '100%',
    height: 180,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
  },
  emojiImage: {
    width: 100,
    height: 100,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  boxText: {
    fontSize: 20,
    color: '#4A0033',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default Sukoon2;
