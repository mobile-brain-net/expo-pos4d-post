import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { leanWords, setPostLean, usePostBook } from '../post';
import type { PostLean } from '../post';
import type { PostStackParamList } from '../navigation/PostNavigator';
import { postInk } from '../theme/postInk';

type Props = NativeStackScreenProps<PostStackParamList, 'PostsList'>;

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

export function PostsListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { posts } = usePostBook();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28, paddingHorizontal: 20, paddingTop: 12 }}
    >
      <Text style={styles.lead}>Each post and its lean. There are four. You do not add another.</Text>
      {posts.map((post) => (
        <View key={post.id} style={styles.row}>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('OnePost', { postId: post.id })}
          >
            <Text style={styles.name}>{post.postName}</Text>
            <Text style={styles.place}>{post.plotPlace}</Text>
            <Text style={styles.lean}>{leanWords(post.lean)}</Text>
          </Pressable>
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
        </View>
      ))}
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
  lead: {
    color: postInk.gold,
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 16,
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,160,23,0.35)',
    paddingVertical: 14,
  },
  name: {
    color: postInk.mark,
    fontSize: 18,
    fontWeight: '700',
  },
  place: {
    color: postInk.mark,
    fontSize: 16,
    marginTop: 2,
  },
  lean: {
    color: postInk.gold,
    fontSize: 14,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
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
  record: {
    borderColor: postInk.gold,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  recordLabel: {
    color: postInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
