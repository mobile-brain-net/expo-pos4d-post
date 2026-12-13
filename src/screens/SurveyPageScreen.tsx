import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SurveyPageView, setPostLean, surveyPageHits, usePostBook } from '../post';
import type { PostLean } from '../post';
import type { PostStackParamList } from '../navigation/PostNavigator';
import { postInk } from '../theme/postInk';

type Props = NativeStackScreenProps<PostStackParamList, 'SurveyPage'>;

function nextLean(lean: PostLean): PostLean {
  if (lean === 'plumb') {
    return 'east';
  }
  if (lean === 'east') {
    return 'west';
  }
  return 'plumb';
}

export function SurveyPageScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const { posts } = usePostBook();
  const hits = surveyPageHits(screenWidth, posts);
  const eastCount = posts.filter((post) => post.lean === 'east').length;
  const westCount = posts.filter((post) => post.lean === 'west').length;
  const plumbCount = posts.filter((post) => post.lean === 'plumb').length;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <View>
        <SurveyPageView posts={posts} />
        {hits.map((hit) => {
          const post = posts.find((row) => row.id === hit.postId);
          if (!post) {
            return null;
          }
          return (
            <Pressable
              key={hit.postId}
              accessibilityRole="button"
              accessibilityLabel={`${post.postName}, ${post.lean}`}
              onPress={() => setPostLean(post.id, nextLean(post.lean))}
              style={[
                styles.hit,
                {
                  left: hit.x - hit.size / 2,
                  top: hit.y - hit.size / 2,
                  width: hit.size,
                  height: hit.size,
                },
              ]}
            />
          );
        })}
      </View>

      <View style={styles.content}>
        <Text style={styles.count}>
          {plumbCount} plumb · {eastCount} east · {westCount} west
        </Text>
        <Text style={styles.notice}>
          Four posts on the survey page. Tap one to set it plumb, leaning east, or leaning west. A
          plumb line stays beside it.
        </Text>
        <Text style={styles.hint}>The post tilts. The line does not.</Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('PostsList')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open posts list</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('OnePost', { postId: posts[0]?.id ?? 'post-gate' })}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open one post and the line</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('PostRecord')}
          style={styles.record}
        >
          <Text style={styles.recordLabel}>Open post record</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: postInk.field,
  },
  hit: {
    position: 'absolute',
  },
  content: {
    paddingHorizontal: 20,
  },
  count: {
    color: postInk.mark,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  notice: {
    color: postInk.gold,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },
  hint: {
    color: postInk.mark,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
    opacity: 0.8,
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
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
  },
  recordLabel: {
    color: postInk.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
