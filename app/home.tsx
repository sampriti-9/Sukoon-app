import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'react-native-calendars';

export default function Home() {
  const router = useRouter();

  const handlePress = () => {
    router.push('/questions'); // ✅ Fixed path (lowercase, matches file)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SUKOON</Text>

      <Calendar
        style={styles.calendar}
        theme={{
          backgroundColor: '#ffffff',
          calendarBackground: '#ffffff',
          todayTextColor: '#F06292',
          arrowColor: '#F06292',
          selectedDayBackgroundColor: '#F06292',
        }}
        markedDates={{
          [new Date().toISOString().split('T')[0]]: {
            selected: true,
            marked: true,
            selectedColor: '#F06292',
          },
        }}
      />

      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Calculate Stress</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    flex: 1,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e11d48',
    marginTop: 60,
    textAlign: 'center',
    marginBottom: 20,
  },
  calendar: {
    borderRadius: 10,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#e11d48',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
  },
});
