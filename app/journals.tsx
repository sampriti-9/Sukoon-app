import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  SafeAreaView, StatusBar, TextInput, Image
} from 'react-native';

import { router } from 'expo-router';

const JournalScreen = () => {
  const [selectedJournal, setSelectedJournal] = useState(null);
  const [textListening, setTextListening] = useState('');
  const [textMemory, setTextMemory] = useState('');
  const [imageUris, setImageUris] = useState([]);
  const [gratitudeAnswers, setGratitudeAnswers] = useState({ q1: '', q2: '', q3: '' });
  const [goals, setGoals] = useState({ travel: '', relationship: '', career: '', spiritual: '', health: '' });
  const [fitnessPage, setFitnessPage] = useState(0);
  const [fitnessData, setFitnessData] = useState({ height: '', weight: '' });
  const [fitnessGoals, setFitnessGoals] = useState({ diet: '', flexibility: '', strength: '', cardio: '', mindfulness: '' });

  const journalTypes = [
    { id: 1, title: 'Dairy Journal', color: '#FDCEDF' },
    { id: 2, title: 'Gratitude Journal', color: '#DCD6F7' },
    { id: 3, title: 'Dreams and Goals Journal', color: '#FFF5B8' },
    { id: 4, title: 'Fitness Journal', color: '#E0F9B5' },
  ];

  const handleImagePick = () => {
    launchImageLibrary({ mediaType: 'photo', selectionLimit: 0 }, (response) => {
      if (!response.didCancel && !response.errorCode && response.assets && response.assets.length > 0) {
        const newUris = response.assets.map(asset => asset.uri);
        setImageUris([...imageUris, ...newUris]);
      }
    });
  };

  const BackButton = () => (
    <TouchableOpacity onPress={() => { setSelectedJournal(null); setFitnessPage(0); }} style={styles.backContainer}>
      <Text style={styles.backText}>← Back</Text>
    </TouchableOpacity>
  );

  const renderFitnessJournal = () => {
    if (fitnessPage === 0) {
      return (
        <View style={[styles.contentContainer, { backgroundColor: '#E0F9B5' }]}>
          <Text style={styles.question}>Enter your Height (cm)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={fitnessData.height}
            onChangeText={(text) => setFitnessData({ ...fitnessData, height: text })}
          />
          <Text style={styles.question}>Enter your Weight (kg)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={fitnessData.weight}
            onChangeText={(text) => setFitnessData({ ...fitnessData, weight: text })}
          />
          <TouchableOpacity style={styles.nextButton} onPress={() => setFitnessPage(1)}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
          <BackButton />
        </View>
      );
    } else {
      return (
        <ScrollView style={[styles.contentContainer, { backgroundColor: '#E0F9B5' }]}>
          {[
            { key: 'diet', title: '🥗 Diet' },
            { key: 'flexibility', title: '🧘 Flexibility' },
            { key: 'strength', title: '💪 Strength Building' },
            { key: 'cardio', title: '🏃 Cardio' },
            { key: 'mindfulness', title: '🧠 Mindfulness' }
          ].map((item) => (
            <View key={item.key}>
              <Text style={styles.question}>{item.title}</Text>
              <TextInput
                style={styles.input}
                multiline
                value={fitnessGoals[item.key]}
                onChangeText={(text) => setFitnessGoals({ ...fitnessGoals, [item.key]: text })}
              />
            </View>
          ))}
          <BackButton />
        </ScrollView>
      );
    }
  };

  const renderContent = () => {
    if (!selectedJournal) return null;

    if (selectedJournal === 'Gratitude Journal') {
      return (
        <View style={[styles.contentContainer, { backgroundColor: '#F3EEFF' }]}>
          <Text style={styles.question}>😊 What made you smile today?</Text>
          <TextInput style={styles.input} value={gratitudeAnswers.q1} onChangeText={(text) => setGratitudeAnswers({ ...gratitudeAnswers, q1: text })} multiline />
          <Text style={styles.question}>💗 What’s something you’re grateful for right now?</Text>
          <TextInput style={styles.input} value={gratitudeAnswers.q2} onChangeText={(text) => setGratitudeAnswers({ ...gratitudeAnswers, q2: text })} multiline />
          <Text style={styles.question}>👥 Who are you thankful for and why?</Text>
          <TextInput style={styles.input} value={gratitudeAnswers.q3} onChangeText={(text) => setGratitudeAnswers({ ...gratitudeAnswers, q3: text })} multiline />
          <BackButton />
        </View>
      );
    }

    if (selectedJournal === 'Dreams and Goals Journal') {
      return (
        <ScrollView style={[styles.contentContainer, { backgroundColor: '#FFF9D6' }]}>
          {[
            { key: 'travel', title: '🌍 Travel Goals' },
            { key: 'relationship', title: '💖 Relationship Goals' },
            { key: 'career', title: '💼 Career Goals' },
            { key: 'spiritual', title: '🕊️ Spiritual Goals' },
            { key: 'health', title: '🧘 Health Goals' }
          ].map((goal) => (
            <View key={goal.key}>
              <Text style={styles.question}>{goal.title}</Text>
              <TextInput
                style={styles.input}
                multiline
                value={goals[goal.key]}
                onChangeText={(text) => setGoals({ ...goals, [goal.key]: text })}
              />
            </View>
          ))}
          <BackButton />
        </ScrollView>
      );
    }

    if (selectedJournal === 'Dairy Journal') {
      return (
        <ScrollView style={[styles.contentContainer, { backgroundColor: '#FDEFF4' }]}>
          <Text style={styles.question}>🗣 I am listening to you</Text>
          <TextInput
            style={styles.input}
            placeholder="Write what you're feeling..."
            value={textListening}
            onChangeText={setTextListening}
            multiline
          />
          <Text style={styles.question}>📸 Memory Lane</Text>
          <TextInput
            style={styles.input}
            placeholder="Write a memory here..."
            value={textMemory}
            onChangeText={setTextMemory}
            multiline
          />
          <TouchableOpacity style={styles.imageButton} onPress={handleImagePick}>
            <Text style={styles.imageButtonText}>Upload Images</Text>
          </TouchableOpacity>
          {imageUris.map((uri, index) => (
            <Image key={index} source={{ uri }} style={styles.uploadedImage} />
          ))}
          <BackButton />
        </ScrollView>
      );
    }

    if (selectedJournal === 'Fitness Journal') {
      return renderFitnessJournal();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />
      <View style={styles.container}>
        {!selectedJournal ? (
          <>
            <Text style={styles.header}>Journal</Text>
            <View style={styles.gridContainer}>
              <View style={styles.row}>
                {journalTypes.slice(0, 2).map((journal) => (
                  <TouchableOpacity
                    key={journal.id}
                    style={[styles.journalContainer, { backgroundColor: journal.color }]}
                    onPress={() => setSelectedJournal(journal.title)}
                  >
                    <Text style={styles.journalTitle}>{journal.title}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.row}>
                {journalTypes.slice(2, 4).map((journal) => (
                  <TouchableOpacity
                    key={journal.id}
                    style={[styles.journalContainer, { backgroundColor: journal.color }]}
                    onPress={() => setSelectedJournal(journal.title)}
                  >
                    <Text style={styles.journalTitle}>{journal.title}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        ) : (
          renderContent()
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1, padding: 16 },
  header: { fontSize: 35, fontWeight: 'bold', marginBottom: 24, textAlign: 'center', color:'#e11d48' },
  gridContainer: { flex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  journalContainer: {
    width: '48%', height: 150, borderRadius: 16, padding: 16,
    justifyContent: 'center', alignItems: 'center', elevation: 4, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 2.5,
  },
  journalTitle: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  contentContainer: { padding: 16, borderRadius: 12, marginBottom: 60 },
  question: { fontSize: 16, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 10,
    minHeight: 80, backgroundColor: '#fff', marginBottom: 16,
  },
  backContainer: {
    backgroundColor: '#1E90FF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    alignSelf: 'center',
    width: '50%',
  },
  backText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  nextButton: {
    backgroundColor: '#1E90FF',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  nextText: { color: '#fff', fontWeight: 'bold' },
  imageButton: {
    backgroundColor: '#1E90FF',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  imageButtonText: { color: '#fff', fontWeight: 'bold' },
  uploadedImage: {
    width: 300,
    height: 300,
    alignSelf: 'center',
    borderRadius: 12,
    marginTop: 10,
    backgroundColor: '#eee',
  },
});

export default JournalScreen;
