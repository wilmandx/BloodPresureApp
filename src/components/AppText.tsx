import { Text, type TextProps } from 'react-native';

import { useAppTheme } from '@/theme/AppThemeProvider';
import { typography, type TypographyVariant } from '@/theme/tokens';

type Props = TextProps & { variant?: TypographyVariant; tone?: 'default' | 'muted' };

export function AppText({ variant = 'bodyMd', tone = 'default', style, ...rest }: Props) {
  const { colors } = useAppTheme();
  const color = tone === 'muted' ? colors.mutedForeground : colors.foreground;
  return <Text {...rest} style={[typography[variant], { color }, style]} />;
}
