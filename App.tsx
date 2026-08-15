import { useState } from 'react';
import { Platform, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { MenuView } from '@expo/ui/community/menu';
import { StatusBar } from 'expo-status-bar';

const options = [
  { id: 'one', title: 'Option one' },
  { id: 'two', title: 'Option two' },
  { id: 'three', title: 'Option three' },
];

export default function App() {
  const [selected, setSelected] = useState('one');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.heading}>Expo UI Menu checkmark repro</Text>
      <Text style={styles.body}>
        Open the menu below repeatedly. On iOS, the selected row's checkmark appears after the
        menu is presented, causing the option labels to shift horizontally.
      </Text>

      <View style={styles.section}>
        <Text style={styles.label}>Selected</Text>
        <Text style={styles.value}>{selected}</Text>
      </View>

      <MenuView
        title="Options"
        actions={options.map((option) => ({
          id: option.id,
          title: option.title,
          state: selected === option.id ? 'on' : 'off',
        }))}
        onPressAction={({ nativeEvent }) => {
          setSelected(nativeEvent.event);
        }}
      >
        <Pressable style={styles.trigger}>
          <Text style={styles.triggerText}>Open menu</Text>
          <Text style={styles.chevron}>⌄</Text>
        </Pressable>
      </MenuView>

      {Platform.OS === 'ios' && (
        <Text style={styles.note}>
          iOS is the affected platform. The issue is easiest to see with the first item selected.
        </Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181818',
    padding: 24,
  },
  heading: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  body: {
    color: '#bbb',
    fontSize: 16,
    lineHeight: 23,
    marginBottom: 28,
  },
  section: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  label: {
    color: '#888',
    fontSize: 15,
  },
  value: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  trigger: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#2a2a2a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  triggerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  chevron: {
    color: '#aaa',
    fontSize: 20,
    lineHeight: 20,
  },
  note: {
    color: '#777',
    fontSize: 13,
    marginTop: 18,
  },
});
