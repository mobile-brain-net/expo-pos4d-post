import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { postInk } from '../theme/postInk';
import {
  groundBandPath,
  letterPPath,
  plumbBobPath,
  plumbLinePath,
  stakePath,
} from './postPath';
import type { SurveyPost } from './postKinds';

const STAGE_HEIGHT = 460;

type Props = {
  post: SurveyPost;
};

export function OnePostView({ post }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = STAGE_HEIGHT;
  const baseX = width / 2 - 18;
  const baseY = height - 64;
  const lineX = baseX + 48;
  const mark = letterPPath(width / 2 - 12, 12, 24);
  const ground = groundBandPath(36, height - 78, width - 72, 36);
  const wood = post.lean === 'plumb' ? postInk.postWood : postInk.postLean;

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={postInk.field} />
        <Path path={mark} color={postInk.mark} />
        <Rect x={24} y={52} width={width - 48} height={height - 76} color={postInk.sheet} />
        <Path path={ground} color={postInk.ground} />
        <Path path={stakePath(baseX, baseY, 280, post.lean)} color={wood} />
        <Path path={plumbLinePath(lineX, baseY - 280, baseY - 10)} color={postInk.gold} />
        <Path path={plumbBobPath(lineX, baseY, 22)} color={postInk.gold} />
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: postInk.field,
  },
});
