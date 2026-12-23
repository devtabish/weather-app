export type Task = {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

export type Filter = 'all' | 'pending' | 'completed'

export const isTaskArray = (v: unknown): v is Task[] =>
  Array.isArray(v) &&
  v.every(
    (t) =>
      t &&
      typeof t.id === 'string' &&
      typeof t.text === 'string' &&
      typeof t.completed === 'boolean',
  )
