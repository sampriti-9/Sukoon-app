import React, { useRef, useState, useEffect } from 'react';
import { View, Text, Button, Animated, StyleSheet, Vibration } from 'react-native';

export default function BreathingScreen() {
  const INHALE_MS = 4000;
  const HOLD_MS = 3000;
  const EXHALE_MS = 4000;

  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('');
  const [timer, setTimer] = useState(0);
  const animation = useRef(new Animated.Value(1)).current;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

  const startCountdown = (ms: number, phaseName: string) => {
    let seconds = Math.ceil(ms / 1000);
    setPhase(phaseName);
    setTimer(seconds);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      seconds -= 1;
      setTimer(seconds);
      if (seconds <= 0 && intervalRef.current) clearInterval(intervalRef.current);
    }, 1000) as unknown as NodeJS.Timeout;
  };

  useEffect(() => {
    let isMounted = true;

    const animateBreath = async (from: number, to: number, duration: number) => {
      return new Promise<void>((resolve) => {
        animation.setValue(from);
        Animated.timing(animation, {
          toValue: to,
          duration,
          useNativeDriver: true,
        }).start(() => resolve());
      });
    };

    const breatheLoop = async () => {
      while (isMounted && running) {
        Vibration.vibrate(300);
        startCountdown(INHALE_MS, 'Inhale');
        await animateBreath(1, 2, INHALE_MS);
        await delay(INHALE_MS);

        startCountdown(HOLD_MS, 'Hold');
        await delay(HOLD_MS);

        Vibration.vibrate(300);
        startCountdown(EXHALE_MS, 'Exhale');
        await animateBreath(2, 1, EXHALE_MS);
        await delay(EXHALE_MS);
      }
    };

    if (running) {
      breatheLoop();
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setPhase('');
      setTimer(0);
      Animated.timing(animation, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }

    return () => {
      isMounted = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, animation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Breathe</Text>
      {phase !== '' && (
        <Text style={styles.phaseText}>
          {phase} — {timer}s
        </Text>
      )}
      <Animated.View
        style={[
          styles.circle,
          {
            transform: [{ scale: animation }],
          },
        ]}
      />
      <View style={styles.buttonContainer}>
        <Button title={running ? 'Stop' : 'Start'} onPress={() => setRunning(!running)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    color: '#333',
    marginBottom: 10,
  },
  phaseText: {
    fontSize: 24,
    color: '#555',
    marginBottom: 20,
  },
  circle: {
    width: 150,
    height: 150,
    backgroundColor: '#a0e7e5',
    borderRadius: 75,
    marginBottom: 40,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
