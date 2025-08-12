import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';
import { router } from 'expo-router';

type StressItem = {
  title: string;
  screen: string;
  icon: any;
};

const StressRelease = () => {
  const stressItems: StressItem[] = [
    { title: 'Breathing', screen: '/str/breathing', icon: require('../assets/images/2.png') },
    { title: 'Songs', screen: '/str/songs', icon: require('../assets/images/4.png') },
    { title: 'Games', screen: '/str/games', icon: require('../assets/images/5.png') },
    { title: 'Meditation', screen: '/str/meditation', icon: require('../assets/images/9.png') },
    { title: 'Communities', screen: '/str/communities', icon: require('../assets/images/15.png') },
    { title: 'Nearby Cafes', screen: '/str/cafes', icon: require('../assets/images/11.png') },
    { title: 'Audio Books', screen: '/str/audiobooks', icon: require('../assets/images/14.png') },
    { title: 'Comic Books', screen: '/str/comicbooks', icon: require('../assets/images/16.png') },
    { title: 'Movies', screen: '/str/movies', icon: require('../assets/images/8.png') },
    { title: 'Go Shopping', screen: '/str/shopping', icon: require('../assets/images/13.png') },
    { title: 'Exercise', screen: '/str/exercise', icon: require('../assets/images/6.png') },
  ];

  const renderGrid = () => {
    const rows = [];
    for (let i = 0; i < stressItems.length; i += 2) {
      const rowItems = stressItems.slice(i, i + 2);
      rows.push(
        <View key={i} style={styles.row}>
          {rowItems.map((item) => (
            <TouchableOpacity
              key={item.title}
              style={styles.box}
              onPress={() => router.push(item.screen)}
            >
              <Image source={item.icon} style={styles.icon} />
              <Text style={styles.boxText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    }
    return rows;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Stress Relief</Text>
        {renderGrid()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default StressRelease;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 20,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#e11d48',

    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
  },
  box: {
    backgroundColor: '#F8BBD0',
    borderRadius: 20,
    width: 150,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    padding: 10,
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  boxText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#880E4F',
    textAlign: 'center',
  },
});
