import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';

export default function SensorDemo() {
  const [data, setData] = useState<{ x: number; y: number; z: number }>({
    x: 0,
    y: 0,
    z: 0,
  });

  useEffect(() => {
    const subscription = Accelerometer.addListener(accelerometerData => {
      setData(accelerometerData);
    });

    Accelerometer.setUpdateInterval(100); // actualiza cada 100ms

    return () => subscription.remove();
  }, []);

  const { x, y, z } = data;

  // Convertimos valores -1..1 en 0..255 para colores
  const normalize = (n: number) => Math.min(255, Math.max(0, Math.floor((n + 1) * 127.5)));

  const red = normalize(x);
  const green = normalize(y);
  const blue = normalize(z);

  const backgroundColor = `rgb(${red}, ${green}, ${blue})`;

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.text}>X: {x.toFixed(2)}</Text>
      <Text style={styles.text}>Y: {y.toFixed(2)}</Text>
      <Text style={styles.text}>Z: {z.toFixed(2)}</Text>
      <Text style={styles.info}>
        El color cambia dinámicamente según el movimiento 📱
      </Text>
      <Text style={styles.info}>
        Color: rgb({red}, {green}, {blue})
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 22,
    marginBottom: 10,
    fontWeight: 'bold',
    color: 'white',
  },
  info: {
    fontSize: 16,
    marginTop: 10,
    color: 'white',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
