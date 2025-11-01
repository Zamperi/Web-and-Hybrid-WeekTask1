import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { TextInput, StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { Limits, parseAge, calcHrLimits } from './utils/utils';

export default function Main() {
  const insets = useSafeAreaInsets();
  const [age, setAge] = useState<string>('');
  const [limits, setLimits] = useState<Limits>({ low: 0, high: 0 });

  useEffect(()=>{
    onCalculate(age);
  }, [age]);

  function onCalculate(ageText: string) {
    const age = parseAge(ageText);
    if (age === null) {
      setLimits({ low: 0, high: 0 });
      return;
    }
    setLimits(calcHrLimits(age));
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={[styles.container, { paddingTop: insets.top + 40 }]}>
        <Text style={styles.headline}>Heart Rate Limits Calculator</Text>
        <Text style={styles.text}>Enter your age:</Text>

        <TextInput
          style={styles.input}
          placeholder="Your age"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          inputMode="numeric"
        />

        <Text style={styles.result}>Lower limit: {limits.low.toFixed(2)} bpm</Text>
        <Text style={styles.result}>Upper limit: {limits.high.toFixed(2)} bpm</Text>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginLeft: 20,
  },
  headline: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
  text: {fontSize: 18, marginBottom: 10},
  input: {
    width: 200,
    height: 40,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    paddingHorizontal: 10,
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginBottom: 20,
  },
  buttonText: { color: '#fff', fontSize: 16 },
  result: { fontSize: 18 },
});
