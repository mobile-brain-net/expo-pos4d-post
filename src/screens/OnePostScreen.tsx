import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { OnePostView, leanWords, setPostLean, usePostBook } from '../post';
import type { PostLean } from '../post';
import type { PostStackParamList } from '../navigation/PostNavigator';
import { postInk } from '../theme/postInk';

type Props = NativeStackScreenProps<PostStackParamList, 'OnePost'>;

const LEANS: PostLean[] = ['plumb', 'east', 'west'];

function leanLabel(lean: PostLean): string {
  if (lean === 'east') {
    return 'East';
  }
  if (lean === 'west') {
    return 'West';
  }
  return 'Plumb';
}

export function OnePostScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const { posts } = usePostBook();
  const post = posts.find((row) => row.id === route.params.postId) ?? posts[0];

  if (!post) {
    return (
      <View style={styles.missing}>
        <Text style={styles.lead}>That post is not on this survey page.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <OnePostView post={post} />
      <Text style={styles.title}>{post.postName}</Text>
      <Text style={styles.lead}>
        {post.plotPlace}. {leanWords(post.lean)}. The plumb line hangs straight beside it.
      </Text>
      <View style={styles.actions}>
        {LEANS.map((lean) => {
          const on = post.lean === lean;
          return (
            <Pressable
              key={lean}
              accessibilityRole="button"
              onPress={() => setPostLean(post.id, lean)}
              style={[styles.pick, on ? styles.pickOn : styles.pickOff]}
            >
              <Text style={[styles.pickText, on ? styles.pickTextOn : styles.pickTextOff]}>
                {leanLabel(lean)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('PostsList')}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Open posts list</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('PostRecord')}
        style={styles.record}
      >
        <Text style={styles.recordLabel}>Open post record</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: postInk.field,
  },
  missing: {
    flex: 1,
    backgroundColor: postInk.field,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    color: postInk.mark,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 8,
  },
  lead: {
    color: postInk.gold,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 14,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 18,
    paddingHorizontal: 20,
  },
  pick: {
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1.5,
  },
  pickOn: {
    backgroundColor: postInk.gold,
    borderColor: postInk.gold,
  },
  pickOff: {
    backgroundColor: 'transparent',
    borderColor: postInk.gold,
  },
  pickText: {
    fontSize: 15,
    fontWeight: '700',
  },
  pickTextOn: {
    color: postInk.field,
  },
  pickTextOff: {
    color: postInk.mark,
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  linkLabel: {
    color: postInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  record: {
    borderColor: postInk.gold,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  recordLabel: {
    color: postInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
