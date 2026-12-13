import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { renderPostRecordPage, usePostBook } from '../post';
import { postInk } from '../theme/postInk';

export function PostRecordScreen() {
  const { posts, rows } = usePostBook();
  const html = renderPostRecordPage({ posts, rows });

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: postInk.field,
  },
});
