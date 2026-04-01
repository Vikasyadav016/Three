import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";

export default function Screen({ children }: any) {
  return <SafeAreaView style={styles.screen}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
});