import axios, { AxiosInstance } from 'axios'

const token = 'b3b3babe-f2a3-4654-9d3f-7e3ced6428d1'
const apiKey = '464ac2c7-82f6-4ee7-8568-8d31840b71ec'

export const instance: AxiosInstance = axios.create({
    baseURL: 'https://social-network.samuraijs.com/api/1.1', // ОБЯЗАТЕЛЬНО строка
    headers: {
        Authorization: `Bearer ${token}`,
        'API-KEY': apiKey,
    },
})
