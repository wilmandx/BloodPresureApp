import { fireEvent, render, screen } from '@testing-library/react-native';

import { AppText } from '@/components/AppText';
import { PrimaryButton } from '@/components/PrimaryButton';
import { AppThemeProvider } from '@/theme/AppThemeProvider';
import { colors } from '@/theme/tokens';

describe('design system', () => {
  test('uses the dark scheme by default', async () => {
    await render(
      <AppThemeProvider>
        <AppText>Sample</AppText>
      </AppThemeProvider>,
    );

    expect(screen.getByText('Sample')).toHaveStyle({ color: colors.dark.foreground });
  });

  test('primary button is an accessible, pressable button', async () => {
    const onPress = jest.fn();
    await render(<PrimaryButton label="Save" onPress={onPress} />);

    fireEvent.press(screen.getByRole('button', { name: 'Save' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
