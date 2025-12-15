import api from './api.js';

export const register=async(userData)=>{
    try {
        const res=await api.post('/auth/register',userData);
        return res.data;
    } catch (error) {
        console.log(error);
        throw {error: error.response.data.message};
    }
}
export const login=async(credentials)=>{
    if(!credentials || !credentials.password || !credentials.email){
        throw { error: 'Invalid credentials: email and password are required' };
    }
    try {
        const res=await api.post('/auth/login',credentials);
        return res.data;
    } catch (error) {
        // console.log(error);
        throw {error: error.response.data.error};
    }
}