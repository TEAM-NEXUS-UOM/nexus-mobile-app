import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";

const HeaderBackground = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 390 420"
        preserveAspectRatio="xMidYMin slice"
      >
        <Defs>
          <RadialGradient id="topRightGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.20" />
            <Stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.07" />
            <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </RadialGradient>

          <RadialGradient id="midLeftGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <Stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.05" />
            <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </RadialGradient>

          <RadialGradient id="lowerRightGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.13" />
            <Stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Soft ambient white orbs */}
        <Circle cx="345" cy="45" r="175" fill="url(#topRightGlow)" />
        <Circle cx="30" cy="240" r="145" fill="url(#midLeftGlow)" />
        <Circle cx="330" cy="315" r="100" fill="url(#lowerRightGlow)" />

        {/* Subtle geometric white accent circles & rings */}
        <Circle
          cx="355"
          cy="35"
          r="118"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.14}
          strokeWidth={1.2}
        />
        <Circle cx="355" cy="35" r="68" fill="#FFFFFF" fillOpacity={0.08} />

        <Circle
          cx="18"
          cy="245"
          r="84"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.14}
          strokeWidth={1.2}
        />
        <Circle cx="44" cy="268" r="34" fill="#FFFFFF" fillOpacity={0.08} />

        <Circle cx="52" cy="72" r="18" fill="#FFFFFF" fillOpacity={0.07} />
        <Circle
          cx="305"
          cy="205"
          r="22"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.15}
          strokeWidth={1}
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "52%",
    overflow: "hidden",
  },
});

export default HeaderBackground;

