import axios from 'axios'
const usersApi = axios.create({
    baseURL: 'http://localhost:3500/users',
    timeout: 5000
})
export default usersApi