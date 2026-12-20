import {
  apiGetTasks,
  apiGetTask,
  apiCreateTask,
  apiUpdateTask,
  apiDeleteTask,
  apiGetStatistics,
  type TaskPayload,
} from './api'

export type { TaskPayload } from './api'

export const getTasks = () => apiGetTasks()
export const getTask = (id: number) => apiGetTask(id)
export const createTask = (data: TaskPayload) => apiCreateTask(data)
export const updateTask = (id: number, data: TaskPayload) => apiUpdateTask(id, data)
export const deleteTask = (id: number) => apiDeleteTask(id)
export const getStatistics = () => apiGetStatistics()
