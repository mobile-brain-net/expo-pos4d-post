import { postInk } from '../theme/postInk';
import { leanWords, type PostLeanRow, type SurveyPost } from './postKinds';

function escapePostPage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderPostRecordPage(input: {
  posts: readonly SurveyPost[];
  rows: readonly PostLeanRow[];
}): string {
  const postLines = input.posts
    .map((post) => {
      return `<li><span>${escapePostPage(post.postName)} · ${escapePostPage(post.plotPlace)}</span><em>${escapePostPage(leanWords(post.lean))}</em></li>`;
    })
    .join('');

  const rowLines =
    input.rows.length === 0
      ? '<p class="empty">No lean has been written yet.</p>'
      : `<ul>${input.rows
          .slice(0, 24)
          .map((row) => {
            return `<li><span>${escapePostPage(row.postName)}</span><em>${escapePostPage(leanWords(row.lean))}</em></li>`;
          })
          .join('')}</ul>`;

  const eastCount = input.posts.filter((post) => post.lean === 'east').length;
  const westCount = input.posts.filter((post) => post.lean === 'west').length;
  const lead =
    eastCount + westCount === 0
      ? 'All four posts stand plumb on the survey page.'
      : `${eastCount} leaning east. ${westCount} leaning west.`;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${postInk.field}; color: ${postInk.mark}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${postInk.gold}; font-size: 16px; line-height: 1.4; margin: 0 0 6px; }
  h2 { font-size: 13px; letter-spacing: 0.4px; text-transform: uppercase; color: ${postInk.gold}; margin: 22px 0 0; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 10px 0; border-top: 1px solid rgba(212,160,23,0.35); font-size: 17px; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${postInk.gold}; font-size: 13px; }
  .empty { color: ${postInk.gold}; }
</style>
</head>
<body>
  <h1>Post record</h1>
  <p class="lead">${escapePostPage(lead)}</p>
  <h2>Each post</h2>
  <ul>${postLines}</ul>
  <h2>Lean notes</h2>
  ${rowLines}
</body>
</html>`;
}
