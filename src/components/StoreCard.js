import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const StoreCard = ({ name, address, distance }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.address}>{address}</Text>
      <Text style={styles.distance}>{distance} km</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: width * 0.04,
    borderRadius: 12,
    marginVertical: width * 0.02,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    alignItems: "flex-start",
  },
  name: {
    fontSize: width * 0.05,
    fontWeight: "600",
    marginBottom: width * 0.015,
    textAlign: "center",
  },
  address: {
    fontSize: width * 0.035,
    color: "#555",
    textAlign: "center",
  },
  distance: {
    marginTop: width * 0.01,
    fontSize: width * 0.032,
    color: "green",
    fontWeight: "500",
    textAlign: "center",
  },
});

export default StoreCard;
