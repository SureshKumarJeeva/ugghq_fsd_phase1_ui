import axios from "axios";

export const api = axios.create({baseURL:import.meta.env.VITE_BASE_URL, withCredentials:true});

export const checkLogin = async() => {
    try{
        const handshake = await api.get('/sanctum/csrf-cookie');
        const response = await api.post("/api/auth/user");
        return response.data;
    }catch(error){
        if(error.status && error.status == 401)
            console.log("Login Expired");
    }
};

export const registerUser = async (newuser) => {
    try{
        // const handshake = await api.get('/sanctum/csrf-cookie');
        const response = await api.post("/api/register", newuser);
        console.log(response.data);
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
        // const handshake = await api.get('/sanctum/csrf-cookie');
        const response = await api.post("/api/auth/login", user);
        return response.data;
    }catch(error){
        if(error.status && error.status == 500){
            alert("Facing internal problem, try again after some time");
        }
        throw new Error("Internal issue");
    }
};

export const fetchPostsAPI = async () => {
    try{
        // const handshake = await api.get('/sanctum/csrf-cookie');
        const response = await api.get("/api/posts");
        return response.data;
    }catch(error){
        if(error.status && error.status == 500){
            throw new Error("Facing internal problem, try again after some time");
        }else if(error.status && error.status == 401){
            throw new Error("Login Expired");
        }else{
            throw new Error("Internal issue");
        }
    }
};

export const createPostAPI = async (blogPost) => {
    try{
        // const handshake = await api.get('/sanctum/csrf-cookie');
        //create a blog post
        const response = await api.post("/api/post", blogPost);
        return response.data;
    }catch(error){
        if(error.status && error.status == 500){
            throw new Error("Facing internal problem, try again after some time");
        }else if(error.status && error.status == 401){
            throw new Error("Login Expired");
        }else if(error.status && error.status == 422){
            throw new Error("Invalid Data");
        }
    }
};

export const logoutAPI = async () => {
    try{
        // const handshake = await api.get('/sanctum/csrf-cookie');
        //create a blog post
        const response = await api.post("/api/logout");
        return response.data;
    }catch(error){
        if(error.status && error.status == 500){
            throw new Error("Facing internal problem, try again after some time");
        }else if(error.status && error.status == 401){
            throw new Error("Login Expired");
        }else if(error.status && error.status == 422){
            throw new Error("Invalid Data");
        }
    }
};