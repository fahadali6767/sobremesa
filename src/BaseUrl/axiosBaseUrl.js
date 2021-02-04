import axios from 'axios';

const axiosUrl = axios.create({
    baseURL: 'https://dev-api.dingdongfood.com.br/'
})
export default axiosUrl