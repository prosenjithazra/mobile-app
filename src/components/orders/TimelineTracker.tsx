import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Check, Circle } from 'lucide-react-native';
import { TimelineStep } from '@/types';
import { Palette, Typography } from '@/constants/theme';

interface TimelineTrackerProps {
  timeline: TimelineStep[];
}

export const TimelineTracker: React.FC<TimelineTrackerProps> = ({ timeline }) => {
  return (
    <View style={styles.container}>
      {timeline.map((step, index) => {
        const isLast = index === timeline.length - 1;

        return (
          <View key={index} style={styles.stepRow}>
            {/* Left Indicator & Connecting Line */}
            <View style={styles.indicatorColumn}>
              {step.done ? (
                <View style={[styles.dotBox, styles.dotBoxDone]}>
                  <Check size={12} color={Palette.white} strokeWidth={3} />
                </View>
              ) : step.active ? (
                <View style={[styles.dotBox, styles.dotBoxActive]}>
                  <View style={styles.pulseInnerDot} />
                </View>
              ) : (
                <View style={[styles.dotBox, styles.dotBoxPending]}>
                  <Circle size={10} color={Palette.charcoalSubtle} strokeWidth={2} />
                </View>
              )}

              {!isLast && (
                <View
                  style={[
                    styles.connectingLine,
                    step.done ? styles.lineDone : styles.linePending,
                  ]}
                />
              )}
            </View>

            {/* Right Text Content */}
            <View style={styles.contentColumn}>
              <View style={styles.titleTimeRow}>
                <Text
                  style={[
                    styles.stepTitle,
                    step.active && styles.stepTitleActive,
                    step.done && styles.stepTitleDone,
                  ]}>
                  {step.step}
                </Text>
                {step.time && (
                  <Text
                    style={[
                      styles.stepTime,
                      step.active && { color: Palette.terracotta, fontWeight: '700' },
                    ]}>
                    {step.time}
                  </Text>
                )}
              </View>

              <Text style={styles.bengaliStepText}>{step.bengaliStep}</Text>

              {step.desc && (
                <Text
                  style={[
                    styles.stepDesc,
                    step.active && { color: Palette.charcoal },
                  ]}>
                  {step.desc}
                </Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  stepRow: {
    flexDirection: 'row',
    minHeight: 64,
  },
  indicatorColumn: {
    width: 32,
    alignItems: 'center',
  },
  dotBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  dotBoxDone: {
    backgroundColor: Palette.sage,
  },
  dotBoxActive: {
    backgroundColor: Palette.terracottaLight,
    borderWidth: 2,
    borderColor: Palette.terracotta,
  },
  pulseInnerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Palette.terracotta,
  },
  dotBoxPending: {
    backgroundColor: Palette.sandBg,
    borderWidth: 1.5,
    borderColor: Palette.surfaceBorder,
  },
  connectingLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
  },
  lineDone: {
    backgroundColor: Palette.sage,
  },
  linePending: {
    backgroundColor: Palette.surfaceBorder,
  },
  contentColumn: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 16,
  },
  titleTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  stepTitleActive: {
    fontFamily: Typography.serifFontFamily,
    color: Palette.terracotta,
    fontSize: 15,
    fontWeight: '800',
  },
  stepTitleDone: {
    color: Palette.charcoal,
  },
  stepTime: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
  },
  bengaliStepText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  stepDesc: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalSubtle,
    lineHeight: 16,
    marginTop: 4,
  },
});
