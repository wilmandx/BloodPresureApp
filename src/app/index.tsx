import { AppText } from '@/components/AppText';
import { Screen } from '@/components/Screen';

export default function HomeScreen() {
  return (
    <Screen>
      <AppText variant="headlineLg" accessibilityRole="header">
        BP Tracker
      </AppText>
    </Screen>
  );
}
