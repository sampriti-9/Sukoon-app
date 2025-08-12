import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { Menu, Provider } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function Info() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);

  const handleNext = () => {
    if (!name || !age || !gender || !city || !email || !password) {
      Alert.alert('Please fill all fields!');
      return;
    }

    // For now, just move to the next screen
    router.push('/moods');
  };

  return (
    <Provider>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text style={styles.title}>Your Info</Text>

          <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Age" value={age} onChangeText={setAge} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="City" value={city} onChangeText={setCity} />
          <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />

          {/* Gender Dropdown */}
          <Pressable style={styles.input} onPress={() => setMenuVisible(true)}>
            <Text style={{ color: gender ? '#000' : '#aaa' }}>{gender || 'Select Gender'}</Text>
          </Pressable>

          <Menu visible={menuVisible} onDismiss={() => setMenuVisible(false)} anchor={{ x: 0, y: 0 }}>
            {['Female', 'Male', 'Transgender'].map(option => (
              <Menu.Item key={option} onPress={() => { setGender(option); setMenuVisible(false); }} title={option} />
            ))}
          </Menu>

          <View style={styles.buttonRow}>
            <Pressable onPress={handleNext} style={styles.button}>
              <Text style={styles.buttonText}>Submit</Text>
            </Pressable>
            <Pressable onPress={() => router.push('../login')} style={styles.loginLink}>
              <Text style={styles.loginText}>Already have an account? Login</Text>
            </Pressable>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFE0E9',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#880E4F',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  buttonRow: {
    marginTop: 20,
    alignItems: 'center',
  },
  button: {
    padding: 14,
    backgroundColor: '#FF69B4',
    borderRadius: 10,
    width: '60%',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loginLink: {
    marginTop: 10,
  },
  loginText: {
    color: '#880E4F',
    fontWeight: '600',
  },
});
