import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { useAppTheme } from '@/theme/AppThemeProvider';
import { layout, spacing } from '@/theme/tokens';

export function Screen({ children }: PropsWithChildren) {
  const { colors } = useAppTheme();
  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: layout.screenPadding,
    gap: spacing.md,
  },
});
