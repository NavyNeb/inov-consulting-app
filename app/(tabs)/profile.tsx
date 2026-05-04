import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing, Typography } from '@/constants/theme';

export default function ProfileScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Profil</ThemedText>
      <ThemedText>Todo 6 will build the profile cards and activity blocks.</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: Spacing.sm,
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  title: {
    ...Typography.subtitle,
  },
});
