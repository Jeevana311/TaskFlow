import { db, simpleHash, makeToken, parseToken } from './mockDb'
import type { MockTask } from './mockDb'

// ── Fake Axios-shaped response ──────────────────────────────────────────────
function ok(data: unknown) { return Promise.resolve({ data }) }
function fail(message: string, status = 400): Promise<never> {
  const err: any = new Error(message)
  err.response = { data: { success: false, message }, status }
  return Promise.reject(err)
}

// ── Auth ────────────────────────────────────────────────────────────────────
export function apiRegister(body: { fullName: string; email: string; password: string }) {
  const users = db.getUsers()
  if (users.find((u) => u.email.toLowerCase() === body.email.toLowerCase()))
    return fail('Email is already registered.', 409)
  const user = {
    id: db.nextUserId(),
    fullName: body.fullName,
    email: body.email,
    passwordHash: simpleHash(body.password),
    createdAt: new Date().toISOString(),
  }
  db.saveUsers([...users, user])
  return ok({ success: true, message: 'Registration successful' })
}

export function apiLogin(body: { email: string; password: string }) {
  const user = db.getUsers().find((u) => u.email.toLowerCase() === body.email.toLowerCase())
  if (!user || user.passwordHash !== simpleHash(body.password))
    return fail('Invalid email or password.', 401)
  return ok({
    success: true,
    message: 'Login successful',
    token: makeToken(user.id),
    user: { id: user.id, fullName: user.fullName, email: user.email },
  })
}

export function apiGetMe(token: string) {
  const userId = parseToken(token)
  const user = db.getUsers().find((u) => u.id === userId)
  if (!user) return fail('Unauthorized', 401)
  return ok({ id: user.id, fullName: user.fullName, email: user.email })
}

// ── Tasks ───────────────────────────────────────────────────────────────────
function currentUserId(): number | null {
  const token = localStorage.getItem('tf_token')
  return token ? parseToken(token) : null
}

export function apiGetTasks() {
  const uid = currentUserId()
  if (!uid) return fail('Unauthorized', 401)
  const tasks = db.getTasks().filter((t) => t.userId === uid)
  return ok(tasks)
}

export function apiGetTask(id: number) {
  const uid = currentUserId()
  const task = db.getTasks().find((t) => t.id === id)
  if (!task) return fail('Task not found', 404)
  if (task.userId !== uid) return fail('Forbidden', 403)
  return ok(task)
}

export function apiCreateTask(body: Omit<MockTask, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) {
  const uid = currentUserId()
  if (!uid) return fail('Unauthorized', 401)
  const now = new Date().toISOString()
  const task: MockTask = { ...body, id: db.nextTaskId(), userId: uid, createdAt: now, updatedAt: now }
  db.saveTasks([...db.getTasks(), task])
  return ok(task)
}

export function apiUpdateTask(id: number, body: Partial<MockTask>) {
  const uid = currentUserId()
  const tasks = db.getTasks()
  const idx = tasks.findIndex((t) => t.id === id)
  if (idx === -1) return fail('Task not found', 404)
  if (tasks[idx].userId !== uid) return fail('Forbidden', 403)
  const updated = { ...tasks[idx], ...body, id, userId: tasks[idx].userId, updatedAt: new Date().toISOString() }
  tasks[idx] = updated
  db.saveTasks(tasks)
  return ok(updated)
}

export function apiDeleteTask(id: number) {
  const uid = currentUserId()
  const tasks = db.getTasks()
  const task = tasks.find((t) => t.id === id)
  if (!task) return fail('Task not found', 404)
  if (task.userId !== uid) return fail('Forbidden', 403)
  db.saveTasks(tasks.filter((t) => t.id !== id))
  return ok({ success: true, message: 'Task deleted successfully' })
}

export function apiGetStatistics() {
  const uid = currentUserId()
  if (!uid) return fail('Unauthorized', 401)
  const tasks = db.getTasks().filter((t) => t.userId === uid)
  const total = tasks.length
  const pending = tasks.filter((t) => t.status === 'PENDING').length
  const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length
  const completionPercentage = total ? Math.round((completed / total) * 100) : 0
  return ok({ total, pending, inProgress, completed, completionPercentage })
}

// Default export kept for any legacy import
export default { post: () => ok({}), get: () => ok({}), put: () => ok({}), delete: () => ok({}) }
