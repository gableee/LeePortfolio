import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCommits, recentPushes, shapeCalendar } from '../src/lib/useGitHub.js';

function push(day, head, commits) {
  return {
    type: 'PushEvent',
    created_at: `2026-12-0${day}T12:00:00Z`,
    repo: { name: 'example/app' },
    payload: { head, commits, ref: 'refs/heads/main' },
  };
}

test('sorts and deduplicates pushes before limiting the feed to six', () => {
  const events = [1, 2, 3, 4, 5, 6, 7, 7].map(day => push(day, String(day)));
  assert.deepEqual(recentPushes(events).map(c => c.sha), ['7', '6', '5', '4', '3', '2']);
});

test('uses one pull request lookup for multiple changes and preserves ordinary commits', async t => {
  const events = [push(2, 'abc'), push(1, 'def', [{ sha: 'def', message: 'Fix layout' }])];
  const pulls = [{ number: 42, merge_commit_sha: 'abc', title: 'feat: improve search', merged_at: events[0].created_at }];
  const fetch = t.mock.method(globalThis, 'fetch', async url => Response.json(url.includes('/pulls?') ? pulls : events));
  const [merge, direct] = await loadCommits('example');
  assert.equal(fetch.mock.callCount(), 2);
  assert.equal(merge.msg, 'Improve search');
  assert.equal(merge.pullUrl, 'https://github.com/example/app/pull/42');
  assert.equal(merge.url, 'https://github.com/example/app/commit/abc');
  assert.equal(direct.msg, 'Fix layout');
  assert.equal(direct.pullUrl, undefined);
});

test('keeps a link to the commit when metadata is unavailable', async t => {
  t.mock.method(globalThis, 'fetch', async url => url.includes('/events/')
    ? Response.json([push(1, 'abc')])
    : new Response(null, { status: 403 }));
  const [commit] = await loadCommits('example');
  assert.equal(commit.msg, 'Pushed to main');
  assert.equal(commit.url, 'https://github.com/example/app/commit/abc');
});

test('distinguishes calendar days from leading empty grid cells', () => {
  const contributions = [1, 3, 0].map((count, i) => ({ date: `2026-12-0${i + 1}`, count }));
  const calendar = shapeCalendar({ contributions });
  assert.equal(calendar.dayCount, 3);
  assert.equal(calendar.cells.length, 5);
  assert.equal(calendar.total, 4);
  assert.equal(calendar.active, 2);
  assert.equal(calendar.busiest.date, '2026-12-02');
});
