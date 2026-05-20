import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ProgressIndicator({ currentLevel }) {
  const steps = Array.from({ length: 15 }, (_, i) => i);

  return (
    <View style={styles.container}>
      {steps.map((index) => {
        const isActive = index === currentLevel;
        const isPassed = index < currentLevel;
        const isCheckpoint = index === 4 || index === 9 || index === 14;

        let dotStyle = [styles.dot];
        if (isPassed) {
          dotStyle.push(styles.passed);
        } else if (isActive) {
          dotStyle.push(styles.active);
        }
        if (isCheckpoint) {
          dotStyle.push(styles.checkpoint);
        }

        return <View key={index} style={dotStyle} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 10,
    gap: 4,
  },
  dot: {
    height: 6,
    flex: 1,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  active: {
    backgroundColor: '#fbbf24',
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
    transform: [{ scaleY: 1.4 }],
  },
  passed: {
    backgroundColor: '#10b981',
  },
  checkpoint: {
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
});
