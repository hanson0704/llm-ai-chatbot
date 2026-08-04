import axios from 'axios';

// Create an Axios instance pointing to our backend API
const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Our Express server runs on port 5000
});

// Interceptor to attach the JWT token to every request automatically
API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const parsedInfo = JSON.parse(userInfo);
        req.headers.authorization = `Bearer ${parsedInfo.token}`;
    }
    return req;
});

export default API;
