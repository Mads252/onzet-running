import React from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from "react-native-maps";
import CustomMarker from "./CustomMarker";
import { MapStyleDark } from "./mapStyle";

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

export default function LiveTrackingScreen({
  region,
  routeCoords,
}: LiveTrackingScreenProps) {
  if (!region) return null;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
        customMapStyle={MapStyleDark}
        provider={PROVIDER_GOOGLE}
      >
        <>
          <Polyline
            coordinates={routeCoords}
            strokeWidth={6}
            strokeColors={["#852170", "#CF414B"]}
          />
          <Marker coordinate={region} title="You">
            <CustomMarker />
          </Marker>
        </>
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
