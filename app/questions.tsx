import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const questions = [
  {
    question: '😊 How have you been feeling lately?',
    options: [
      { text: 'Very happy and content', score: 0 },
      { text: 'Generally okay', score: 2 },
      { text: 'Neutral', score: 4 },
      { text: 'A bit low or down', score: 5 },
      { text: 'Very upset or distressed', score: 8 },
    ],
  },
  {
    question: '😴 Do you feel rested when you wake up?',
    options: [
      { text: 'Always', score: 0 },
      { text: 'Most of the time', score: 1 },
      { text: 'Sometimes', score: 4 },
      { text: 'Rarely', score: 7 },
      { text: 'Never', score: 9 },
    ],
  },
  {
    question: '⚡ How is your energy level throughout the day?',
    options: [
      { text: 'Very high and consistent', score: 0 },
      { text: 'Generally good', score: 2 },
      { text: 'Average', score: 4 },
      { text: 'Low at times', score: 6 },
      { text: 'Very low or drained', score: 8 },
    ],
  },
  {
    question: '🔄 Have you experienced mood swings recently?',
    options: [
      { text: 'Not at all', score: 0 },
      { text: 'Rarely', score: 2 },
      { text: 'Occasionally', score: 5 },
      { text: 'Often', score: 7 },
      { text: 'Very frequently', score: 9 },
    ],
  },
  {
    question: '📋 Do you feel overwhelmed with responsibilities?',
    options: [
      { text: 'Never', score: 0 },
      { text: 'Rarely', score: 2 },
      { text: 'Sometimes', score: 5 },
      { text: 'Often', score: 7 },
      { text: 'Almost always', score: 10 },
    ],
  },
  {
    question: '🍽️ How are your eating habits these days?',
    options: [
      { text: 'Very healthy and regular', score: 0 },
      { text: 'Mostly healthy', score: 2 },
      { text: 'Average', score: 4 },
      { text: 'Skipping meals occasionally', score: 6 },
      { text: 'Unhealthy or irregular', score: 8 },
    ],
  },
  {
    question: '🛌 Are you having trouble sleeping or relaxing?',
    options: [
      { text: 'Not at all', score: 0 },
      { text: 'Rarely', score: 2 },
      { text: 'Sometimes', score: 5 },
      { text: 'Often', score: 7 },
      { text: 'Always', score: 10 },
    ],
  },
  {
    question: '🧠 Do you find it difficult to concentrate?',
    options: [
      { text: 'Never', score: 0 },
      { text: 'Rarely', score: 2 },
      { text: 'Sometimes', score: 5 },
      { text: 'Often', score: 7 },
      { text: 'Very frequently', score: 9 },
    ],
  },
  {
    question: '😰 Have you felt anxious or on edge?',
    options: [
      { text: 'Not at all', score: 0 },
      { text: 'A little', score: 3 },
      { text: 'Occasionally', score: 5 },
      { text: 'Often', score: 7 },
      { text: 'Constantly', score: 10 },
    ],
  },
  {
    question: '💼 How do you feel about your current workload?',
    options: [
      { text: 'Very manageable', score: 0 },
      { text: 'Mostly manageable', score: 2 },
      { text: 'Somewhat stressful', score: 5 },
      { text: 'Overwhelming at times', score: 7 },
      { text: 'Completely overwhelming', score: 10 },
    ],
  },
];

export default function Questionnaire() {  // ✅ Changed from QuestionnaireScreen to Questionnaire
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const router = useRouter();

  const handleSelect = (score: number) => {
    const updated = [...answers, score];
    setAnswers(updated);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      calculateStress(updated);
    }
  };

  const calculateStress = (finalAnswers: number[]) => {
    const total = finalAnswers.reduce((acc, val) => acc + val, 0);
    const maxTotal = questions.reduce(
      (acc, q) => acc + Math.max(...q.options.map(opt => opt.score)),
      0
    );
    const percentage = Math.round((total / maxTotal) * 100);

    let level = '';
    if (percentage <= 30) level = 'Basic Stress 😊';
    else if (percentage <= 60) level = 'Intermediate Stress 😟';
    else level = 'Extreme Stress 😣';

    setResult(`Stress Level: ${percentage}%\n${level}`);

    // Navigate to sukoon2.tsx with score after short delay
    setTimeout(() => {
      router.replace({
        pathname: '/sukoon2',
        params: { stressScore: percentage.toString() },
      });
    }, 2000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {result ? (
        <Text style={styles.result}>{result}</Text>
      ) : (
        <View style={styles.questionContainer}>
          <Text style={styles.question}>{questions[current].question}</Text>
          {questions[current].options.map((opt, i) => (
            <TouchableOpacity
              key={i}
              style={styles.optionButton}
              onPress={() => handleSelect(opt.score)}
            >
              <Text style={styles.optionText}>{opt.text}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  questionContainer: {
    marginBottom: 24,
  },
  question: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  optionButton: {
    backgroundColor: '#FFE0E9',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  optionText: {
    fontSize: 16,
  },
  result: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
