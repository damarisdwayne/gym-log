import { topWeight, totalVolume } from './series'
import type { ExerciseEntry, SessionMap } from '@/types'

export type DatedEntry = {
  date: string
  order: number
  entry: ExerciseEntry
}

export type ExerciseHistory = {
  name: string
  entries: DatedEntry[]
  bestWeight: number
  lastWeight: number
  previousWeight: number | null
  lastVolume: number
}

export const exerciseKey = (name: string) => name.trim().toLowerCase()

const byMostRecent = (a: DatedEntry, b: DatedEntry) =>
  b.date.localeCompare(a.date) || b.order - a.order

export const flattenEntries = (sessions: SessionMap): DatedEntry[] =>
  Object.entries(sessions)
    .flatMap(([date, entries]) =>
      entries.map((entry, order) => ({ date, order, entry })),
    )
    .sort(byMostRecent)

export const buildHistories = (sessions: SessionMap): ExerciseHistory[] => {
  const grouped = new Map<string, DatedEntry[]>()

  for (const item of flattenEntries(sessions)) {
    const key = exerciseKey(item.entry.name)
    grouped.set(key, [...(grouped.get(key) ?? []), item])
  }

  return [...grouped.values()]
    .map((entries) => {
      const [last, previous] = entries
      return {
        name: last.entry.name,
        entries,
        bestWeight: entries.reduce(
          (max, item) => Math.max(max, topWeight(item.entry.sets)),
          0,
        ),
        lastWeight: topWeight(last.entry.sets),
        previousWeight: previous ? topWeight(previous.entry.sets) : null,
        lastVolume: totalVolume(last.entry.sets),
      }
    })
    .sort((a, b) => byMostRecent(a.entries[0], b.entries[0]))
}

export const findLastEntry = (
  sessions: SessionMap,
  name: string,
  excludeDate?: string,
): DatedEntry | null => {
  const key = exerciseKey(name)
  if (!key) return null
  return (
    flattenEntries(sessions).find(
      (item) =>
        exerciseKey(item.entry.name) === key &&
        item.date !== excludeDate,
    ) ?? null
  )
}

export const findLastEntries = (sessions: SessionMap): Map<string, DatedEntry> => {
  const last = new Map<string, DatedEntry>()
  for (const item of flattenEntries(sessions)) {
    const key = exerciseKey(item.entry.name)
    if (!last.has(key)) last.set(key, item)
  }
  return last
}

export const mergeExerciseNames = (...lists: string[][]) => {
  const names = new Map<string, string>()
  for (const name of lists.flat()) {
    const key = exerciseKey(name)
    if (key && !names.has(key)) names.set(key, name.trim())
  }
  return [...names.values()].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}
