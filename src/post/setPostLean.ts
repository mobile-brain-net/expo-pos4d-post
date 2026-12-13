import { writePostLean } from './postBook';
import type { PostLean, SurveyPost } from './postKinds';

export function setPostLean(postId: string, lean: PostLean): SurveyPost | null {
  return writePostLean(postId, lean);
}
