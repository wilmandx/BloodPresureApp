import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Disclaimer } from '@/components/Disclaimer';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <Screen>
      <AppText tone="muted">
        Record your blood pressure Readings and keep them on this phone.
      </AppText>
      <Disclaimer />
      <View style={styles.spacer} />
      <PrimaryButton label="Add Reading" onPress={() => router.push('/add-reading')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  spacer: { flex: 1 },
});
