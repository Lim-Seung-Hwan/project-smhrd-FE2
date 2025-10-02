import axios from 'axios'

const instance = axios.create({ baseURL: 'http://192.168.219.56:8070' })
//const instance = axios.create({ baseURL: 'https://project.smhrd.com:8070' })

export default instance
