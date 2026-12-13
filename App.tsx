import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PostNavigator } from './src/navigation/PostNavigator';
import { hydratePostBook } from './src/post';
import { postInk } from './src/theme/postInk';

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    hydratePostBook().finally(() => {
      if (live) {
        setOpen(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? (
          <PostNavigator />
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={postInk.gold} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: postInk.field,
  },
  boot: {
    flex: 1,
    backgroundColor: postInk.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
