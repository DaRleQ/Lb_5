import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import LoginScreen from './LoginScreen';
import SquareScreen from './SquareScreen';

export default function App() {
  const [currentTask, setCurrentTask] = useState(null);

  return (
    <View style={styles.container}>
      {currentTask === null ? (
        <View style={styles.menu}>
          <Button title="1. Базове завдання (Login)" onPress={() => setCurrentTask('login')} />
          <View style={{ marginVertical: 10 }} />
          <Button title="2. Індивідуальне (Квадрат)" onPress={() => setCurrentTask('square')} />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <Button title="<- Повернутись в меню" onPress={() => setCurrentTask(null)} color="gray" />
          {currentTask === 'login' ? <LoginScreen /> : <SquareScreen />}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingVertical: 50 },
  menu: { flex: 1, justifyContent: 'center', padding: 20 }
});