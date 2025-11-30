import React from "react";
import { Text, StyleSheet } from "react-native";

export default function B({ children }: { children: React.ReactNode }) {
  return (
    <Text style={styles.b}>
        {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  b: {
    fontWeight: 700
  }
});
