import { StyleSheet, View } from 'react-native';

import { AppText } from './AppText';
import { useAppTheme } from '@/theme/AppThemeProvider';
import { radius, spacing } from '@/theme/tokens';

export function Disclaimer() {
  const { colors } = useAppTheme();
  return (
    <View
      accessibilityRole="summary"
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <AppText variant="label">Not a medical device</AppText>
      <AppText variant="bodySm" tone="muted">
        BP Tracker only stores the values you enter. It does not diagnose, interpret, or give
        medical advice. Talk to a healthcare professional about your blood pressure.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.xs,
  },
});
