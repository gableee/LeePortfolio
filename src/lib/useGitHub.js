import { useEffect, useState } from 'react';

// Live GitHub activity, no token needed.
//   heatmap → github-contributions-api.jogruber.de (reads the public profile calendar; private
//             contributions appear only as anonymous counts if enabled on the profile)
//   commits → api.github.com public events (official API, 60 requests/hour per visitor IP)
// Kept fresh while the page is open: re-checked every 3 minutes and whenever the tab regains focus.
// Responses are cached in sessionStorage for 2 minutes so quick reloads don't burn the rate limit.
// The calendar service caches GitHub's graph on its side too, so new commits can take a while to show.
const TTL = 2 * 60 * 1000;
const POLL = 3 * 60 * 1000;
const FOREVER = 7 * 24 * 60 * 60 * 1000; // a commit's message never changes

async function cachedEntry(key, url, ttl = TTL, as = 'json') {
  try {
    const hit = JSON.parse(sessionStorage.getItem(key));
    if (hit && Date.now() - hit.t < ttl) return { ...hit, cached: true };
  } catch { /* storage blocked or empty */ }
  const r = await fetch(url, as === 'json' ? { headers: { Accept: 'application/json' } } : undefined);
  if (!r.ok) throw new Error(String(r.status));
  const v = as === 'json' ? await r.json() : await r.text();
  const entry = { t: Date.now(), v };
  try { sessionStorage.setItem(key, JSON.stringify(entry)); } catch { /* full or blocked */ }
  return entry;
}

export async function cached(...args) {
  return (await cachedEntry(...args)).v;
}

export function ago(d) {
  const s = (Date.now() - new Date(d)) / 1000;
  for (const [n, u] of [[31536000, 'year'], [2592000, 'month'], [604800, 'week'], [86400, 'day'], [3600, 'hour'], [60, 'minute']])
    if (s >= n) { const k = Math.floor(s / n); return `${k} ${u}${k > 1 ? 's' : ''} ago`; }
  return 'just now';
}

const day = s => new Date(s + 'T00:00:00');

export function shapeCalendar(data) {
  const days = data.contributions || [];
  if (!days.length) throw new Error('empty');
  const cells = Array(day(days[0].date).getDay()).fill(null).concat(days); // weeks start on Sunday, like GitHub
  const weeks = Math.ceil(cells.length / 7);
  const months = [];
  let last = -1;
  for (let w = 0; w < weeks; w++) {
    const d = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!d) continue;
    const m = day(d.date).getMonth();
    if (m !== last) { months.push({ w, name: day(d.date).toLocaleString('en', { month: 'short' }) }); last = m; }
  }
  // drop a first month label that would collide with the next one
  if (months.length > 1 && months[1].w - months[0].w < 3) months.shift();
  const total = data.total?.lastYear ?? days.reduce((a, d) => a + d.count, 0);

  // streaks and the busiest day, for the stats row
  let longest = 0, run = 0, active = 0, best = days[0];
  for (const d of days) {
    if (d.count > 0) { run++; active++; longest = Math.max(longest, run); } else run = 0;
    if (d.count > best.count) best = d;
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue; // today may not have a commit yet
    else break;
  }
  const busiest = { count: best.count, date: best.date, label: day(best.date).toLocaleString('en', { month: 'short', day: 'numeric' }) };
  return { cells, weeks, months, total, active, longest, current, busiest, dayCount: days.length };
}

// Resolve merge titles in one request per repository. Cache only the fields the feed uses.
export function recentPushes(events) {
  const seen = new Set();
  const items = [];
  const pushes = events.filter(e => e.type === 'PushEvent')
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  for (const { repo: { name: repo }, payload, created_at: when } of pushes) {
    const commits = payload.commits?.length ? [...payload.commits].reverse() : [{ sha: payload.head }];
    for (const { sha, message } of commits) {
      if (!sha || seen.has(repo + sha)) continue;
      seen.add(repo + sha);
      items.push({ repo, sha, when, msg: message?.split('\n')[0], branch: payload.ref?.replace('refs/heads/', '') });
      if (items.length === 6) return items;
    }
  }
  return items;
}

async function mergedChanges(repo, head) {
  const key = 'gh-pr:' + repo;
  try {
    const hit = JSON.parse(sessionStorage.getItem(key));
    if (hit?.head === head) return hit.rows;
  } catch { /* storage blocked */ }
  const response = await fetch(`https://api.github.com/repos/${repo}/pulls?state=closed&sort=updated&direction=desc&per_page=30`);
  if (!response.ok) throw new Error(String(response.status));
  const pulls = await response.json();
  const rows = pulls.filter(p => p.merged_at && p.merge_commit_sha)
    .map(p => ({ sha: p.merge_commit_sha, number: p.number, title: p.title }));
  try { sessionStorage.setItem(key, JSON.stringify({ head, rows })); } catch { /* storage blocked */ }
  return rows;
}

export async function loadCommits(user) {
  const events = await cached('gh-ev:' + user, `https://api.github.com/users/${encodeURIComponent(user)}/events/public?per_page=50`);
  const items = recentPushes(events);
  const pulls = new Map();
  for (const { repo, sha } of items) {
    if (!pulls.has(repo)) pulls.set(repo, mergedChanges(repo, sha).catch(() => []));
  }
  return Promise.all(items.map(async item => {
    const { repo, sha, branch } = item;
    const url = `https://github.com/${repo}/commit/${sha}`;
    const pr = (await pulls.get(repo)).find(p => p.sha === sha);
    if (pr) {
      const title = pr.title.replace(/^(feat|fix|docs|chore)(: |\/)/i, '');
      return { ...item, url, msg: title.replace(/^./, c => c.toUpperCase()), number: pr.number,
        pullUrl: `https://github.com/${repo}/pull/${pr.number}` };
    }
    if (item.msg) return { ...item, url };
    try {
      const d = await cached('gh-c:' + sha, `https://api.github.com/repos/${repo}/commits/${sha}`, FOREVER);
      const [subject, ...body] = d.commit.message.split('\n');
      const msg = /^Merge pull request #/.test(subject) ? body.find(line => line.trim()) || subject : subject;
      return { ...item, url, msg };
    } catch {
      return { ...item, url, msg: branch ? 'Pushed to ' + branch : 'View commit' };
    }
  }));
}

// calendar / commits: undefined while loading, 'error' on failure, otherwise data.
// A failed refresh keeps the last good data on screen. updated = time of the last good load.
export default function useGitHub(user, enabled) {
  const [calendar, setCalendar] = useState();
  const [commits, setCommits] = useState();
  const [updated, setUpdated] = useState();
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    const keep = set => () => live && set(prev => (prev && prev !== 'error' ? prev : 'error'));
    const load = () => {
      cachedEntry('gh-cal:' + user, `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`)
        .then(entry => ({ data: shapeCalendar(entry.v), at: entry.t, cached: entry.cached }))
        .then(({ data, at, cached }) => {
          if (!live) return;
          setCalendar(data);
          setUpdated({ at, cached });
        }, () => {
          if (!live) return;
          keep(setCalendar)();
          setUpdated(prev => prev && { ...prev, cached: true });
        });
      loadCommits(user)
        .then(v => live && setCommits(v), keep(setCommits));
    };
    const visible = () => document.visibilityState === 'visible';
    const onShow = () => { if (visible()) load(); };
    load();
    const timer = setInterval(() => { if (visible()) load(); }, POLL);
    document.addEventListener('visibilitychange', onShow);
    return () => { live = false; clearInterval(timer); document.removeEventListener('visibilitychange', onShow); };
  }, [user, enabled]);
  return { calendar, commits, updated };
}
