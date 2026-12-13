import { useSyncExternalStore } from 'react';

import { getPostSnapshot, subscribePostBook } from './postBook';
import type { PostLeanRow, SurveyPost } from './postKinds';

export function usePostBook(): {
  ready: boolean;
  posts: readonly SurveyPost[];
  rows: readonly PostLeanRow[];
} {
  const snapshot = useSyncExternalStore(subscribePostBook, getPostSnapshot, getPostSnapshot);
  return {
    ready: snapshot.ready,
    posts: snapshot.book.posts,
    rows: snapshot.book.rows,
  };
}
