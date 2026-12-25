// Recent searches live in this browser only and are never sent anywhere.
const KEY = 'docs-recent-searches';

export function readRecent() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved.filter((q) => typeof q === 'string') : [];
  } catch {
    return []; // storage blocked or not ours
  }
}

export function saveRecent(recent) {
  try {
    localStorage.setItem(KEY, JSON.stringify(recent));
  } catch {
    // storage blocked: searches are just not remembered
  }
}
