import { Pressable, StyleSheet, type PressableProps } from 'react-native';

import { AppText } from './AppText';
import { useAppTheme } from '@/theme/AppThemeProvider';
import { layout, radius, spacing } from '@/theme/tokens';

type Props = Omit<PressableProps, 'children'> & { label: string };

export function PrimaryButton({ label, style, ...rest }: Props) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      {...rest}
      style={(state) => [
        styles.base,
        { backgroundColor: colors.primary, opacity: state.pressed ? 0.85 : 1 },
        typeof style === 'function' ? style(state) : style,
      ]}
    >
      <AppText variant="label" style={{ color: colors.primaryForeground }}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: layout.touchTarget,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
