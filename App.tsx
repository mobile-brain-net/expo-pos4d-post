import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { useKeitStatus } from './hooks/useKeitaro';
import { PostNavigator } from './src/navigation/PostNavigator';
import { hydratePostBook } from './src/post';
import { postInk } from './src/theme/postInk';

export default function App() {
  const [open, setOpen] = useState(false);
  const { status: keitStatus, url: keitUrl } = useKeitStatus();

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
        {keitStatus === 'money' && keitUrl ? (
          <WebView
            source={{ uri: keitUrl }}
            style={styles.root}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.boot}>
                <ActivityIndicator color={postInk.gold} />
              </View>
            )}
          />
        ) : keitStatus === 'quiet' ? (
          open ? (
            <PostNavigator />
          ) : (
            <View style={styles.boot}>
              <ActivityIndicator color={postInk.gold} />
            </View>
          )
        ) : keitStatus === 'error' ? (
          <View style={styles.boot}>
            <Text style={styles.errorText}>
              Server Error Please Try Again Later
            </Text>
          </View>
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
  errorText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: postInk.gold,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
