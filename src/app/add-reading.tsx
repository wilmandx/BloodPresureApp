import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';

export default function AddReadingScreen() {
  const router = useRouter();

  return (
    <Screen>
      <AppText tone="muted">The Reading form will appear here.</AppText>
      <View style={styles.spacer} />
      <PrimaryButton label="Close" onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  spacer: { flex: 1 },
});
