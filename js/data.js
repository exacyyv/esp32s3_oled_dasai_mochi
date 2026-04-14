// data.js — fetch and cache ideas from JSON

let _cache = null;

async function loadIdeas() {
  if (_cache) return _cache;
  try {
    const res = await fetch('data/ideas.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    _cache = await res.json();
    return _cache;
  } catch (err) {
    console.error('Failed to load ideas.json', err);
    return [];
  }
}
