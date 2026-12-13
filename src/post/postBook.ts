import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  seedPostBook,
  seedSurveyPosts,
  type PostBook,
  type PostLean,
  type PostLeanRow,
  type SurveyPost,
} from './postKinds';

const STORAGE_KEY = 'pos4d.post.book.v1';

type PostSnapshot = {
  ready: boolean;
  book: PostBook;
};

type Listener = () => void;

let book: PostBook = seedPostBook();
let ready = false;
let snapshot: PostSnapshot = { ready, book };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function commit(next: PostBook, isReady: boolean) {
  book = next;
  ready = isReady;
  snapshot = { ready, book };
  listeners.forEach((listener) => listener());
}

function persist() {
  const payload = JSON.stringify(book);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function makeRowId(): string {
  return `lean-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function normalizePost(entry: unknown, fallback: SurveyPost): SurveyPost {
  if (!entry || typeof entry !== 'object') {
    return fallback;
  }
  const row = entry as Partial<SurveyPost>;
  const lean: PostLean =
    row.lean === 'east' ? 'east' : row.lean === 'west' ? 'west' : 'plumb';
  return {
    ...fallback,
    lean,
  };
}

function normalizeBook(value: unknown): PostBook {
  const seeded = seedPostBook();
  if (!value || typeof value !== 'object') {
    return seeded;
  }
  const raw = value as Partial<PostBook>;
  const posts = seedSurveyPosts().map((fallback) => {
    const found = Array.isArray(raw.posts)
      ? raw.posts.find((item) => item && typeof item === 'object' && (item as SurveyPost).id === fallback.id)
      : undefined;
    return normalizePost(found, fallback);
  });

  const rows: PostLeanRow[] = [];
  if (Array.isArray(raw.rows)) {
    for (const entry of raw.rows) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }
      const row = entry as Partial<PostLeanRow>;
      if (
        typeof row.id !== 'string' ||
        typeof row.postId !== 'string' ||
        typeof row.postName !== 'string' ||
        typeof row.plotPlace !== 'string' ||
        typeof row.at !== 'string' ||
        (row.lean !== 'plumb' && row.lean !== 'east' && row.lean !== 'west')
      ) {
        continue;
      }
      rows.push({
        id: row.id,
        postId: row.postId,
        postName: row.postName,
        plotPlace: row.plotPlace,
        lean: row.lean,
        at: row.at,
      });
    }
  }

  return { posts, rows };
}

export function subscribePostBook(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getPostSnapshot(): PostSnapshot {
  return snapshot;
}

export function hydratePostBook(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = loadPostBook();
  }
  return hydratePromise;
}

async function loadPostBook(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      commit(seedPostBook(), true);
      persist();
      return;
    }
    commit(normalizeBook(JSON.parse(raw) as unknown), true);
  } catch {
    commit(seedPostBook(), true);
  }
}

export function writePostLean(postId: string, lean: PostLean): SurveyPost | null {
  const post = book.posts.find((row) => row.id === postId);
  if (!post) {
    return null;
  }
  if (post.lean === lean) {
    return post;
  }

  const nextPost: SurveyPost = { ...post, lean };
  const row: PostLeanRow = {
    id: makeRowId(),
    postId: post.id,
    postName: post.postName,
    plotPlace: post.plotPlace,
    lean,
    at: new Date().toISOString(),
  };
  commit(
    {
      posts: book.posts.map((item) => (item.id === postId ? nextPost : item)),
      rows: [row, ...book.rows],
    },
    ready,
  );
  persist();
  return nextPost;
}
