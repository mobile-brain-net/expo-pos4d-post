import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { Fragment } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { postInk } from '../theme/postInk';
import {
  groundBandPath,
  letterPPath,
  plumbBobPath,
  plumbLinePath,
  stakePath,
  surveySheetPath,
} from './postPath';
import type { SurveyPost } from './postKinds';

export const SURVEY_HEIGHT = 440;

export type PostHit = {
  postId: string;
  x: number;
  y: number;
  size: number;
};

function postStations(width: number, height: number, count: number): { x: number; y: number }[] {
  const left = 52;
  const right = width - 52;
  const span = right - left;
  const groundY = height - 72;
  return Array.from({ length: count }, (_, index) => ({
    x: left + (span * index) / Math.max(1, count - 1),
    y: groundY,
  }));
}

type Props = {
  posts: readonly SurveyPost[];
};

export function SurveyPageView({ posts }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = SURVEY_HEIGHT;
  const sheet = surveySheetPath(16, 48, width - 32, height - 64);
  const mark = letterPPath(width / 2 - 12, 10, 24);
  const ground = groundBandPath(28, height - 78, width - 56, 28);
  const stations = postStations(width, height, posts.length);

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={postInk.field} />
        <Path path={mark} color={postInk.mark} />
        <Path path={sheet} color={postInk.sheet} />
        {Array.from({ length: 9 }, (_, index) => {
          const y = 72 + index * 34;
          return (
            <Rect
              key={`rule-${index}`}
              x={28}
              y={y}
              width={width - 56}
              height={1}
              color={postInk.grid}
            />
          );
        })}
        <Path path={ground} color={postInk.ground} />
        {posts.map((post, index) => {
          const at = stations[index];
          if (!at) {
            return null;
          }
          const lineX = at.x + 22;
          const wood = post.lean === 'plumb' ? postInk.postWood : postInk.postLean;
          return (
            <Fragment key={post.id}>
              <Path path={stakePath(at.x, at.y, 148, post.lean)} color={wood} />
              <Path path={plumbLinePath(lineX, at.y - 148, at.y - 8)} color={postInk.gold} />
              <Path path={plumbBobPath(lineX, at.y - 4, 12)} color={postInk.gold} />
            </Fragment>
          );
        })}
      </Canvas>
    </View>
  );
}

export function surveyPageHits(screenWidth: number, posts: readonly SurveyPost[]): PostHit[] {
  const width = Math.max(320, screenWidth);
  const stations = postStations(width, SURVEY_HEIGHT, posts.length);
  return posts.map((post, index) => {
    const at = stations[index] ?? { x: 80, y: SURVEY_HEIGHT - 72 };
    return {
      postId: post.id,
      x: at.x,
      y: at.y - 80,
      size: 72,
    };
  });
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: postInk.field,
  },
});
