// Transfer progress only. The file is anonymous and cannot prove who earned it.
// Free-form student text may be sensitive. Offer a copy without written responses.
// Keep this module browser-native. legacy-export/index.html embeds the same validator.
const FORMAT = 'maple-academy-progress'
const KEYS = Object.freeze({
  math6: 'maple.math.on6.v2', math7: 'maple.math.on7.v2', math8: 'maple.math.on8.v2',
  preferences: 'maple.math.preferences', senior: 'maple.senior.1'
})
const MAX_BUCKET = 4 * 1024 * 1024
const MAX_FILE = 5 * MAX_BUCKET + 1024

function check(ok) {
  if (!ok) throw new TypeError('Invalid or unsupported Maple progress')
}
function object(x) {
  check(x && typeof x === 'object' && !Array.isArray(x) && Object.getPrototypeOf(x) === Object.prototype)
  return x
}
function inspect(x, depth = 0) {
  check(depth <= 20)
  if (typeof x === 'string') {
    // PostgreSQL jsonb cannot store a zero byte or an unpaired surrogate.
    check(!/[\u0000\uD800-\uDFFF]/u.test(x))
  } else if (x !== null && typeof x === 'object') {
    if (Array.isArray(x)) check(Object.getPrototypeOf(x) === Array.prototype && x.length <= 10000)
    else object(x)
    for (const key of Object.getOwnPropertyNames(x)) {
      check(!['__proto__', 'prototype', 'constructor', 'toJSON'].includes(key))
      const prop = Object.getOwnPropertyDescriptor(x, key)
      check('value' in prop)
      inspect(prop.value, depth + 1)
    }
  } else check(x === null || typeof x === 'boolean' || Number.isFinite(x))
}
function bounded(text, max) {
  check(typeof text === 'string' && text.length <= max && new TextEncoder().encode(text).length <= max)
  return text
}
function flag(x, fallback = false) {
  if (x === undefined) return fallback
  check(typeof x === 'boolean')
  return x
}
function integer(x, min, max) {
  check(Number.isInteger(x) && x >= min && x <= max)
  return x
}
function identifier(x, pattern) {
  check(typeof x === 'string' && pattern.test(x))
  return x
}
function unique(values, max, validate) {
  check(Array.isArray(values) && values.length <= max)
  return [...new Set(Array.from(values, validate))]
}
function dictionary(x, validateKey, transform) {
  return Object.fromEntries(Object.entries(object(x)).map(([k, v]) => [validateKey(k), transform(v, k)]))
}
function mathId(id, bucket) {
  if (id === 't' && bucket === 'math6') return id
  return identifier(id, /^(?:[1-9]|1\d|2[012]|c[0-4])$/)
}
function reviewTopic(p) {
  object(p)
  const origin = integer(p.origin, 1, 22)
  const lab = integer(p.lab ?? 0, 0, 9)
  // course.js puts this single label into a button. Never pass markup through.
  const skill = Array.isArray(p.skill) && p.skill.length === 2 &&
    p.skill.every(s => typeof s === 'string' && s.length > 0 && s.length <= 180 && !/[<>&"\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(s))
    ? [...p.skill] : ['第 ' + origin + ' 关', 'Level ' + origin]
  return { origin, lab, skill }
}
function trapezoid(q) {
  // This quiz uses only dimensions, unlike the other randomized exercises.
  // Invalid or older exercise shapes restart without affecting the stars.
  if (!q || !Array.isArray(q.problems) || q.problems.length !== 5) return null
  try {
    const problems = q.problems.map((p, i) => {
      const a = integer(p.a, 3, 8), b = integer(p.b, 7, 15), h = integer(p.h, 3, 10)
      check(a < b && p.u === (i < 3 ? 'cm' : 'm'))
      return {a, b, h, u: p.u}
    })
    return {
      problems, i: integer(q.i, 0, 4), solved: flag(q.solved), hints: integer(q.hints ?? 0, 0, 2),
      mistakes: integer(q.mistakes ?? 0, 0, Number.MAX_SAFE_INTEGER),
      draft: identifier(q.draft ?? '', /^[0-9.,，。０-９ ．]{0,14}$/)
    }
  } catch { return null }
}
function mathRecord(raw, id) {
  object(raw)
  const steps = values => unique(values ?? [], 5, n => integer(n, 0, 4))
  const r = {
    seen: flag(raw.seen), step: integer(raw.step ?? 0, 0, 4),
    a: integer(raw.a ?? 6, 3, 8), b: integer(raw.b ?? 10, 9, 14), h: integer(raw.h ?? 4, 3, 8),
    fold: integer(raw.fold ?? 0, 0, 2), experimented: flag(raw.experimented),
    stars: integer(raw.stars ?? 0, 0, 5), completed: flag(raw.completed),
    lab: integer(raw.lab ?? 0, 0, 9), visited: steps(raw.visited), review: steps(raw.review),
    params: {}, quiz: id === 't' ? trapezoid(raw.quiz) : null
  }
  // Generic lab controls have different valid ranges in every lesson. Reset
  // them, and regenerate practice from the installed curriculum at next use.
  if (id !== 't' && r.review.length) {
    if (raw.quiz != null) {
      check(Array.isArray(raw.quiz.problems) && raw.quiz.problems.length <= 5)
      r.importedReview = r.review.map(i => raw.quiz.problems[i]).filter(p => p?.origin != null).map(reviewTopic)
    } else {
      const topics = raw.importedReview ?? []
      check(Array.isArray(topics) && topics.length <= 5)
      r.importedReview = topics.map(reviewTopic)
    }
  }
  return r
}
const lessonId = x => identifier(x, /^[pbk](?:[1-9]|1[0-8])$/)
const quizId = x => identifier(x, /^[pbk](?:[1-9]|1[0-8])-[0-8]$/)
const cardId = x => identifier(x, /^[pbk](?:[1-9]|1[0-8])-[0-2]$/)
const runId = x => identifier(x, /^(?:errors|(?:story-|deep-)?[pbk](?:[1-9]|1[0-8])?)$/)
const deckId = x => identifier(x, /^(?:all|[pbk](?:[1-9]|1[0-8])?)$/)
const choice = n => integer(n, 0, 3)
// Only accept references that the course can actually resume in this activity.
function maxQuestions(id) {
  if (id === 'errors') return 486
  return id.replace(/^(?:story|deep)-/,'').length === 1 ? 10 : 3
}
function practiceRun(r, id) {
  object(r)
  const keys = unique(r.keys, maxQuestions(id), quizId)
  const group = id.replace(/^(?:story|deep)-/,'')
  const tier = id.startsWith('story-') ? 1 : id.startsWith('deep-') ? 2 : 0
  for (const key of keys) {
    if (id === 'errors') continue
    const [lesson, q] = key.split('-')
    check(group.length === 1 ? lesson[0] === group : lesson === group)
    // Original subject challenges picked core questions. Expanded ones mix tiers.
    if (group.length > 1 || tier) check(Math.floor(Number(q)/3) === tier)
  }
  check(keys.length > 0 && keys.length === r.keys.length && Array.isArray(r.order) && r.order.length === keys.length)
  const order = r.order.map(row => {
    const out = unique(row, 4, choice)
    check(out.length === 4)
    return out
  })
  const missed = unique(r.missed ?? [], keys.length, quizId)
  check(missed.every(k => keys.includes(k)))
  const i = integer(r.i, 0, keys.length)
  const picked = unique(r.picked ?? [], 4, choice), solved = flag(r.solved)
  check(solved === picked.includes(0) && (i < keys.length || picked.length === 0))
  return {keys, order, i, missed, picked, solved, help: flag(r.help)}
}
function flashcards(pack, group) {
  object(pack)
  const all = unique(pack.all, 162, cardId)
  check(all.length === pack.all.length)
  if (group !== 'all') check(all.every(key =>
    group.length === 1 ? key[0] === group : key.split('-')[0] === group))
  return {all, i: integer(pack.i, 0, all.length - 1), side: flag(pack.side), pending: flag(pack.pending)}
}
function senior(d) {
  check(['last','recent','step','stars','saved','wrong','mastered','runs','notes','cards','record','history','en','sound','languageChosen']
    .some(k => Object.hasOwn(d, k)))
  return {
    en: flag(d.en, true), languageChosen: flag(d.languageChosen), sound: flag(d.sound, true),
    last: lessonId(d.last ?? 'p1'), recent: identifier(d.recent ?? 'p', /^[pbk]$/),
    step: dictionary(d.step ?? {}, lessonId, n => integer(n, 0, 2)),
    stars: unique(d.stars ?? [], 486, quizId), saved: unique(d.saved ?? [], 54, lessonId),
    wrong: unique(d.wrong ?? [], 486, quizId), mastered: unique(d.mastered ?? [], 162, cardId),
    history: unique(d.history ?? [], 54, lessonId),
    runs: dictionary(d.runs ?? {}, runId, practiceRun), cards: dictionary(d.cards ?? {}, deckId, flashcards),
    record: dictionary(d.record ?? {}, runId, (n,id) => integer(n, 0, maxQuestions(id))),
    // Preserve the exact essay text. Consumers MUST use textContent, .value
    // or the original senior course's esc() when rendering this field.
    // writing.js and comparisons.js define these 33 answer fields.
    notes: dictionary(d.notes ?? {}, k => identifier(k, /^(?:p-0-[0-5]|p-[1-3]-[0-2]|[bk]-[0-2]-[0-2])$/), s => {
      check(typeof s === 'string' && s.length <= 4000)
      return s
    })
  }
}
export function validateBucket(bucket, data) {
  check(typeof bucket === 'string' && Object.hasOwn(KEYS, bucket))
  object(data)
  inspect(data)
  bounded(JSON.stringify(data), MAX_BUCKET)
  if (bucket === 'senior') return senior(data)
  const prefs = {en: flag(data.en, true), audio: flag(data.audio, true)}
  if (bucket === 'preferences') {
    check(['en','audio','grade','languageChosen'].some(k => Object.hasOwn(data,k)))
    return {...prefs, grade: integer(data.grade ?? 6, 6, 8), languageChosen: flag(data.languageChosen)}
  }
  const id = k => mathId(k, bucket)
  return {...prefs, last: id(data.last ?? '1'), records: dictionary(data.records, id, mathRecord)}
}
export function readLegacy(storage) {
  const out = {}
  for (const [bucket, key] of Object.entries(KEYS)) {
    const raw = storage.getItem(key)
    if (raw != null) out[bucket] = validateBucket(bucket, JSON.parse(bounded(raw, MAX_BUCKET)))
    else if (bucket === 'math6') {
      const prior = storage.getItem('maple.math.on6.v1')
      if (prior == null) continue
      const old = object(JSON.parse(bounded(prior, MAX_BUCKET)))
      inspect(old)
      if (flag(old.seen)) out.math6 = validateBucket(bucket, {
        last: old.completed ? '21' : 't', audio: old.audio !== false, records: {t: old}
      })
    }
  }
  return out
}
function normalize(buckets) {
  object(buckets)
  const names = Object.keys(buckets)
  check(names.length >= 1 && names.length <= 5)
  return Object.fromEntries(names.map(k => [k, validateBucket(k, buckets[k])]))
}
// Native course state and old-site storage can contain extra UI fields. Their
// validated projection is the only accepted *file* schema. A file cannot bind an
// account, claim a version, introduce question markup or select a destination.
function requireFileFields(input, clean) {
  if (input === null || typeof input !== 'object') return
  check(clean !== null && typeof clean === 'object' && Array.isArray(input) === Array.isArray(clean))
  for (const key of Object.keys(input)) {
    check(Object.hasOwn(clean, key))
    requireFileFields(input[key], clean[key])
  }
}
export function parseLegacy(text) {
  const bundle = object(JSON.parse(bounded(text, MAX_FILE)))
  check(Object.keys(bundle).length === 3 && ['format','version','buckets'].every(k => Object.hasOwn(bundle,k)))
  check(bundle.format === FORMAT && bundle.version === 1)
  const clean = normalize(bundle.buckets)
  requireFileFields(bundle.buckets, clean)
  return clean
}
export function encodeLegacy(buckets, includeNotes = true) {
  check(typeof includeNotes === 'boolean')
  const clean = normalize(buckets)
  if (!includeNotes && clean.senior) clean.senior.notes = {}
  return bounded(JSON.stringify({format: FORMAT, version: 1, buckets: clean}), MAX_FILE)
}
