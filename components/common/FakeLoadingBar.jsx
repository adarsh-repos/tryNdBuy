import React, { useEffect, useRef } from "react";
import { View, Text, Animated, Easing } from "react-native";
import { useAppTheme } from "../../theme/theme";

const FakeLoadingBar = ({ duration = 5000,width = 100 }) => {
  const progress = useRef(new Animated.Value(0)).current;

  const { theme } = useAppTheme();

  // checkpoints in percentage
  const checkpoints = [20, 30, 50, 75, 90, 100];

  useEffect(() => {
    let animations = [];
    let previous = 0;

    checkpoints.forEach((point, index) => {
      const distance = point - previous;
      const fraction = distance / 100;
      const stepDuration = duration * fraction;

      animations.push(
        Animated.timing(progress, {
          toValue: point,
          duration: stepDuration,
          easing: Easing.linear,
          useNativeDriver: false,
        })
      );

      // Add a pause at each checkpoint (except last)
      if (index !== checkpoints.length - 1) {
        animations.push(
          Animated.delay(400) // pause time in ms
        );
      }

      previous = point;
    });

    Animated.sequence(animations).start();
  }, [duration, progress]);

  const widthInterpolated = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={{width:width }}>
      <View
        style={{
          height: 8,
          backgroundColor: theme.colors.border,
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{
            height: 20,
            backgroundColor: theme.colors.text,
            width: widthInterpolated,
          }}
        />
      </View>
    </View>
  );
};

export default FakeLoadingBar;
