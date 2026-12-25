const MAX_PAST_ENTRIES = 100

export type History<Entry> = {
  past: Entry[]
  present: Entry
  future: Entry[]
}

export function createHistory<Entry>(present: Entry): History<Entry> {
  return { past: [], present, future: [] }
}

export function replacePresent<Entry>(
  history: History<Entry>,
  present: Entry
): History<Entry> {
  return { ...history, present }
}

export function pushEntry<Entry>(
  { past, present }: History<Entry>,
  entry: Entry
): History<Entry> {
  return {
    past: [...past, present].slice(-MAX_PAST_ENTRIES),
    present: entry,
    future: []
  }
}

export function undo<Entry>(history: History<Entry>): History<Entry> {
  const previousEntry = history.past.at(-1)

  return previousEntry === undefined
    ? history
    : {
        past: history.past.slice(0, -1),
        present: previousEntry,
        future: [history.present, ...history.future]
      }
}

export function redo<Entry>(history: History<Entry>): History<Entry> {
  const [nextEntry, ...future] = history.future

  return nextEntry === undefined
    ? history
    : { past: [...history.past, history.present], present: nextEntry, future }
}
