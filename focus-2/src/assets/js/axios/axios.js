import axios from 'axios';
import store from "store";
// 使用由库提供的配置的默认值来创建实例
// 此时超时配置的默认值是 `0`
const httpRequest = axios.create(
    {
        timeout: 10000, // 请求超时时间毫秒
    }
);
// 添加请求拦截器
httpRequest.interceptors.request.use(config => {
  // 在发送请求之前做些什么
  // 为请求头对象，添加Token验证的Authorization字段
  config.headers.token = store.get('token');
  return config
}, error => {
  // 对请求错误做些什么
  return Promise.reject(error)
});
// 添加响应拦截器
httpRequest.interceptors.response.use(response => {
  // 对响应数据做点什么
  return response;
}, error => {
  // 对响应错误做点什么
  return Promise.reject(new Error(error));
})

export default httpRequest;
