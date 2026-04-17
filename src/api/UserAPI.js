import axios from "axios";

export const api = axios.create({baseURL:"http://localhost:8000", withCredentials:true});

export const checkLogin = async() => {
    try{
        // const handshake = await api.get('/sanctum/csrf-cookie');
        const response = await api.post("/api/auth/user");
        console.log("axios:"+JSON.stringify(response.data));
        return response.data;
    }catch(error){
        if(error.status && error.status == 401)
            console.log("Initial check issue");
    }
};

export const registerUser = async (newuser) => {
    try{
        const handshake = await api.get('/sanctum/csrf-cookie');
        const response = await api.post("/api/register", newuser);
        return response.data;
    }catch(error){
        if(error.status && error.status == 500){
            alert("Facing internal problem, try again after some time");
        }
        throw new Error("Internal issue");
    }
};

export const userLogin = async (user) => {
    try{
        const handshake = await api.get('/sanctum/csrf-cookie');
        const response = await api.post("/api/auth/login", user);
        return response.data;
    }catch(error){
        if(error.status && error.status == 500){
            alert("Facing internal problem, try again after some time");
        }
        throw new Error("Internal issue");
    }
};