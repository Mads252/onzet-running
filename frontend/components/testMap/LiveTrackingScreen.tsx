import React from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

type LiveTrackingScreenProps = {
  region: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null;

  routeCoords: {
    latitude: number;
    longitude: number;
  }[];
};

export default function LiveTrackingScreen({ region, routeCoords }: LiveTrackingScreenProps) {
  if (!region) return null;

  return (
    <View style={styles.container}>
      <MapView style={styles.map} region={region}>
        <>
          <Polyline coordinates={routeCoords} strokeWidth={4} strokeColor="#007AFF" />
          <Marker coordinate={region} title="You" />
        </>
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
