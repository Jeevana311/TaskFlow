import axios from 'axios'

export interface AuthUser {
  id: number
  fullName: string
  email: string
}

export interface TaskPayload {
  title: string
  description: string
  category: string
  priority: string
  status: string
  deadline: string
}

export interface Task extends TaskPayload {
  id: number
  createdAt: string
  updatedAt: string
}

export interface TaskStatistics {
  total: number
  pending: number
  inProgress: number
  completed: number
  completionPercentage: number
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tf_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? ''
    if (error.response?.status === 401 && !/\/auth\/(login|register)$/.test(url)) {
      localStorage.removeItem('tf_token')
      localStorage.removeItem('tf_user')
      window.dispatchEvent(new Event('tf:unauthorized'))
    }
    return Promise.reject(error)
  },
)

export const apiRegister = (body: { fullName: string; email: string; password: string }) =>
  api.post<{ success: boolean; message: string }>('/auth/register', body)

export const apiLogin = (body: { email: string; password: string }) =>
  api.post<{ success: boolean; message: string; token: string; user: AuthUser }>('/auth/login', body)

export const apiGetMe = () => api.get<AuthUser>('/users/me')

export const apiGetTasks = () => api.get<Task[]>('/tasks')

export const apiGetTask = (id: number) => api.get<Task>(`/tasks/${id}`)

export const apiCreateTask = (body: TaskPayload) => api.post<Task>('/tasks', body)

export const apiUpdateTask = (id: number, body: Partial<TaskPayload>) =>
  api.put<Task>(`/tasks/${id}`, body)

export const apiDeleteTask = (id: number) => api.delete(`/tasks/${id}`)

export const apiGetStatistics = () => api.get<TaskStatistics>('/tasks/statistics')
