import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { useAuthStore } from '@/store/useAuthStore';
import { useWizardStore } from '@/store/useWizardStore';
import { Button } from '@/components/Button';
import Svg, { Path } from 'react-native-svg';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { colors } from '@/theme/colors';

export const ResultScreen = () => {
  const logout = useAuthStore(state => state.logout);
  const resetWizard = useWizardStore(state => state.resetWizard);

  const handleReset = async () => {
    resetWizard();
    logout();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          entering={FadeIn.duration(1000).delay(200)}
          style={styles.iconContainer}
        >
          <Svg
            width={100}
            height={100}
            viewBox="0 0 24 24"
            fill="none"
            stroke={colors.success}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <Path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <Path d="M22 4L12 14.01l-3-3" />
          </Svg>
        </Animated.View>

        <Animated.Text
          entering={SlideInDown.duration(600).delay(400)}
          style={styles.title}
        >
          Offer Unlocked!
        </Animated.Text>

        <Animated.Text
          entering={SlideInDown.duration(600).delay(600)}
          style={styles.subtitle}
        >
          Congratulations! Your information has been received and your exclusive
          offer is ready.
        </Animated.Text>

        <Animated.View
          entering={SlideInDown.duration(600).delay(800)}
          style={styles.buttonContainer}
        >
          <Button title="Done & Logout" onPress={handleReset} />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 32,
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: colors.text,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: colors.textSecondary,
    marginBottom: 48,
    lineHeight: 26,
  },
  buttonContainer: {
    width: '100%',
  },
});
