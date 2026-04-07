import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';

export default function SquareScreen() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState('');

  const calculate = () => {
    const n = parseFloat(number);
    if (isNaN(n)) setResult('Введіть число!');
    else setResult(`Квадрат: ${n * n}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Індивідуальне: Квадрат числа</Text>
      <TextInput
        placeholder="Введіть число"
        keyboardType="numeric"
        onChangeText={setNumber}
        style={styles.input}
      />
      <Button title="Обчислити" onPress={calculate} />
      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 50 },
  header: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
  input: { borderBottomWidth: 1, marginBottom: 15, padding: 5 },
  result: { marginTop: 20, fontSize: 24, fontWeight: 'bold', color: 'green' }
});