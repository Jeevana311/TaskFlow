import { apiRegister, apiLogin, apiGetMe } from './api'

export const register = (data: { fullName: string; email: string; password: string }) =>
  apiRegister(data)

export const login = (data: { email: string; password: string }) =>
  apiLogin(data)

export const getMe = () => {
  const token = localStorage.getItem('tf_token') ?? ''
  return apiGetMe(token)
}
