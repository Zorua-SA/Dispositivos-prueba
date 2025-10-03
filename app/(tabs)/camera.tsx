import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { CameraView } from 'expo-camera'; // 👈 importante en las últimas versiones

export default function CameraDemo() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [hasMediaPermission, setHasMediaPermission] = useState<boolean | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const cameraRef = useRef<CameraView | null>(null); // 👈 aquí corregimos el tipo

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');

      const mediaStatus = await MediaLibrary.requestPermissionsAsync();
      setHasMediaPermission(mediaStatus.status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current) {
      const data = await cameraRef.current.takePictureAsync();
      setPhoto(data.uri);

      if (hasMediaPermission) {
        await MediaLibrary.saveToLibraryAsync(data.uri);
        alert('📸 Foto guardada en la galería!');
      }
    }
  };

  if (hasCameraPermission === null) {
    return (
      <View>
        <Text>Solicitando permisos...</Text>
      </View>
    );
  }

  if (!hasCameraPermission) {
    return (
      <View>
        <Text>Permiso de cámara denegado</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {!photo ? (
        <>
          <CameraView
            style={{ flex: 1 }}
            facing="back" // 👈 en vez de CameraType.back
            ref={cameraRef}
          />
          <Button title="Tomar Foto" onPress={takePicture} />
        </>
      ) : (
        <View style={styles.preview}>
          <Image source={{ uri: photo }} style={styles.image} />
          <Button title="Volver a la cámara" onPress={() => setPhoto(null)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  preview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '90%',
    height: '70%',
    borderRadius: 10,
  },
});
