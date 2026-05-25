import { View, StyleSheet, Text, Pressable } from "react-native";
import { useState, useRef } from "react";
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from "react-native-maps";
import CustomMarker from "./CustomMarker";
import { MapStyleDark } from "./mapStyle";

const TestMap = () => {
  const [region, setRegion] = useState({
    latitude: 52.5200066,
    longitude: 13.404954,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });
  const [routeCoordinates, setRouteCoordinates] = useState<
    { latitude: number; longitude: number }[]
  >([]);
  const myLocation = {
    latitude: 52.5200066,
    longitude: 13.404954,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  };
  const mapRef = useRef<MapView>(null);
  const goToTokyo = () => {
    //Animate the user to new region. Complete this animation in 3 seconds
    mapRef.current?.animateToRegion(myLocation, 1 * 1000);
  };

  return (
    <View style={styles.container}>
      <Text className=" z-10">Current latitude: {region.latitude}</Text>
      <Text className=" z-10">Current longitude: {region.longitude}</Text>
      <Pressable
        onPress={goToTokyo}
        className="z-10 p-2 bg-blue-500 rounded-lg"
      >
        <Text>Go to Tokyo</Text>
      </Pressable>
      <View className="w-5 h-5 bg-red-500"></View>
      <MapView
        style={styles.map}
        initialRegion={region}
        provider={PROVIDER_GOOGLE}
        ref={mapRef}
        onRegionChangeComplete={(region) =>
          setRouteCoordinates((prev) => [
            ...prev,
            { latitude: region.latitude, longitude: region.longitude },
          ])
        }
        customMapStyle={MapStyleDark}
      >
        {/* <Marker pinColor="orange" coordinate={region} /> */}
        <Marker
          pinColor="orange"
          coordinate={routeCoordinates[routeCoordinates.length - 1] || region}
        >
          <CustomMarker />
        </Marker>
        <Polyline
          coordinates={[
            { latitude: 52.5200066, longitude: 13.404954 },
            ...routeCoordinates,
          ]}
          strokeColor={"#852170"}
          strokeWidth={4}
          lineDashPattern={[1]}
        />

        {/* <Marker pinColor="orange" image={require("@/assets/images/icon.jpg")} coordinate={region} /> */}
      </MapView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});

export default TestMap;
