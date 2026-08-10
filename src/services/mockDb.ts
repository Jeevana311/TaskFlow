// In-memory mock backend backed by localStorage

export interface MockUser {
  id: number
  fullName: string
  email: string
  passwordHash: string
  createdAt: string
}

export interface MockTask {
  id: number
  title: string
  description: string
  category: string
  priority: string
  status: string
  deadline: string
  createdAt: string
  updatedAt: string
  userId: number
}

function load<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback } catch { return fallback }
}
function save(key: string, val: unknown) { localStorage.setItem(key, JSON.stringify(val)) }

export const db = {
  getUsers: (): MockUser[] => load('_tf_users', []),
  saveUsers: (u: MockUser[]) => save('_tf_users', u),

  getTasks: (): MockTask[] => load('_tf_tasks', []),
  saveTasks: (t: MockTask[]) => save('_tf_tasks', t),

  nextUserId: () => {
    const users: MockUser[] = load('_tf_users', [])
    return users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1
  },
  nextTaskId: () => {
    const tasks: MockTask[] = load('_tf_tasks', [])
    return tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1
  },
}

// Simple hash so we don't store plain text in localStorage
export function simpleHash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  return h.toString(36)
}

// Fake JWT — just a base64 payload
export function makeToken(userId: number) {
  const payload = btoa(JSON.stringify({ sub: String(userId), iat: Date.now() }))
  return `mock.${payload}.sig`
}

export function parseToken(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return Number(payload.sub)
  } catch { return null }
}
