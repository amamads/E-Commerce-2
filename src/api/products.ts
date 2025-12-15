import axios from 'axios'
const productsApi = axios.create({
    baseURL: 'http://localhost:3500/products',
    timeout: 5000
})
export default productsApi