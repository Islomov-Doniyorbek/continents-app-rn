import { Ionicons } from "@expo/vector-icons";
import { Text } from "@react-navigation/elements";
import { router, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Dimensions } from "react-native";
import { Easing } from "react-native-reanimated";

export default function SlidingGlobe3() {
  const translateX = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'] // 0° dan 360° gacha
  });
  const IMAGE_WIDTH = 370; 
  const IMAGES = [
    require("../assets/images/map.jpg"),
    require("../assets/images/map.jpg"),
    require("../assets/images/map.jpg"),
  ];

  useEffect(() => {
    startAnimation();
    Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000, // 4 soniyada bir aylanadi
        useNativeDriver: true,
        easing: (t) => t, // linear bo'lishi uchun
      })
      ])
    ).start();
  }, []);

  const startAnimation = () => {
    translateX.setValue(0);

    Animated.loop(
      Animated.sequence([
        Animated.timing(translateX, {
          toValue: -IMAGE_WIDTH * (IMAGES.length - 1),
          duration: 3000 * (IMAGES.length - 1),
          useNativeDriver: true,
          easing: Easing.linear
        }),
        Animated.delay(0)
      ])
    ).start();
  };

  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(tabs)");
    }, 4000);

    return () => clearTimeout(timer);
  }, []);
  const c = 100
  const { width, height } = Dimensions.get('window');
  
  return (
    <View style={styles.container}>
        <View style={{position: "absolute", width: "100%", height: "100%"}}>
            {[...Array(c)].map((_, index) => (
                <Ionicons
                name="star"
                key={index}
                style={{
                    position: 'absolute',
                    left: Math.random() * width,
                    top: Math.random() * height,
                    color: "azure"
                }}
                />
            ))}
        </View>
        <View>
            <Text style={{
                fontSize: 42,
                fontWeight: 600,
                fontFamily: "Roboto Medium",
                letterSpacing: 3,
                color: "azure"
            }}>
                Qit`alar
            </Text>
        </View>
      <View style={{ width: IMAGE_WIDTH, height: 200, borderRadius: "50%", borderWidth: 2, overflow: "hidden" }}>
        {IMAGES.map((img, index) => (
          <Animated.Image
            key={index}
            source={img}
            style={{
              width: IMAGE_WIDTH,
              height: 200,
              position: "absolute",
              left: IMAGE_WIDTH * index,       
              transform: [{ translateX }],
            }}
          />
        ))}
      </View>
      <Animated.View style={{transform: [{ rotate: rotation }], marginTop: 20 }}>
        <View style={
            {
                width: 40,
                height: 40,
                borderRadius: "50%",
                borderStyle: "dotted",
                borderWidth: 6,
                borderColor: "azure",
                filter: "drop-shadow(0 0 4px white), drop-shadow(6px 2px 6px white)"
            }
        }>
        
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000016"
  },
});
