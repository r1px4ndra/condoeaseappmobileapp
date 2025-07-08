import { API_URL } from '../.env'
import axios from 'axios'

export const login = async (email, password) => {
  return axios.post(`${API_URL}/api/login`, { email, password })
}

export const register = async (firstName, lastName, email, password) => {
  return axios.post(`${API_URL}/api/registerstep2`, {
    firstName,
    lastName,
    email,
    password
  })
}
