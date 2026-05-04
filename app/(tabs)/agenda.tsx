import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing, Typography } from '@/constants/theme';

export default function AgendaScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Agenda</ThemedText>
      <ThemedText>Todo 5 will add the interactive calendar and event cards.</ThemedText>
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
