import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  ActivityIndicator,
  Dimensions,
  Alert,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { stores as allStores } from '../utils/StoreData';
import StoreCard from '../components/StoreCard';
import { requestLocationPermission } from '../utils/Permissions';

const { width } = Dimensions.get('window');

const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const NearbyStoresScreen = () => {
  const [nearbyStores, setNearbyStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        console.log('Location permission denied');
        setLoading(false);
        return;
      }

      Geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;
          console.log('User location:', latitude, longitude);

          const filteredStores = allStores
            .map(store => {
              const distance = getDistanceFromLatLonInKm(
                latitude,
                longitude,
                store.latitude,
                store.longitude,
              );
              return { ...store, distance: Number(distance.toFixed(2)) };
            })
            .filter(store => store.distance <= 1);

          if (filteredStores.length === 0) {
            Alert.alert(
              "No stores found",
              "No stores found within 1 km",
              [{ text: "OK" }]
            );
          }

          setNearbyStores(filteredStores);
          setLoading(false);
        },
        error => {
          console.log('Location error:', error);
          setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    };

    fetchLocation();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Nearby Stores</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={nearbyStores}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <StoreCard
              name={item.name}
              address={item.address}
              distance={item.distance}
              image={item.image}
            />
          )}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 20, color: "#555", fontSize: width * 0.04 }}>
              No stores found within 1 km
            </Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: width * 0.05, 
    backgroundColor: '#e6f2ff' 
  },
  header: {
    fontSize: width * 0.06,
    fontWeight: '700',
    marginBottom: width * 0.04,
    color: "#333",
  },
});

export default NearbyStoresScreen;
