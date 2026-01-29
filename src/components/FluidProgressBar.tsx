import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
  withRepeat,
  withSequence,
} from 'react-native-reanimated';
import { colors } from '@/theme/colors';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const { width } = Dimensions.get('window');

interface FluidProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const FluidProgressBar = ({
  currentStep,
  totalSteps,
}: FluidProgressBarProps) => {
  const progress = (currentStep + 1) / totalSteps;
  const progressWidth = useSharedValue(0);

  useEffect(() => {
    progressWidth.value = withTiming(progress * width, {
      duration: 1000,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [progress, progressWidth]);

  const animatedProps = useAnimatedProps(() => {
    const w = progressWidth.value;
    const h = 6;

    // Simple rectangular path for the bar, could be curved if desired
    const path = `M0,0 L${w},0 L${w},${h} L0,${h} Z`;

    return {
      d: path,
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={width} height={6} style={styles.svg}>
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={colors.secondary} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.primary} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        {/* Background Track */}
        <Path
          d={`M0,0 L${width},0 L${width},6 L0,6 Z`}
          fill={colors.border}
          fillOpacity={0.3}
        />

        {/* Animated Progress with Gradient */}
        <AnimatedPath animatedProps={animatedProps} fill="url(#grad)" />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 6,
    width: '100%',
    overflow: 'hidden',
  },
  svg: {
    width: '100%',
    height: '100%',
  },
});
