import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function GradeBadge({ harf, renk }) {
  return (
    <View style={[styles.rozet, { backgroundColor: renk + "20" }]}>
      <Text style={[styles.yazi, { color: renk }]}>{harf}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  rozet: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  yazi: {
    fontWeight: "800",
    fontSize: 13,
  },
});