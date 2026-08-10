import {
  apiGetTasks,
  apiGetTask,
  apiCreateTask,
  apiUpdateTask,
  apiDeleteTask,
  apiGetStatistics,
} from './api'

export interface TaskPayload {
  title: string
  description: string
  category: string
  priority: string
  status: string
  deadline: string
}

export const getTasks = () => apiGetTasks()
export const getTask = (id: number) => apiGetTask(id)
export const createTask = (data: TaskPayload) => apiCreateTask(data as any)
export const updateTask = (id: number, data: TaskPayload) => apiUpdateTask(id, data as any)
export const deleteTask = (id: number) => apiDeleteTask(id)
export const getStatistics = () => apiGetStatistics()
