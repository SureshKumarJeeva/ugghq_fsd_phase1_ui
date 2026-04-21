import Header from "../Components/Header";
import Sidebar from "../Components/Sidebar";
import Content from "../Components/Content";
import { useEffect } from "react";
import {useNavigate} from 'react-router-dom';
import { checkLogin } from "../api/UserAPI";

function AddPost(){
    const navigate = useNavigate();

    useEffect(()=>{
        async function loginStatusCheck(){
            const loginStatus = await checkLogin();
            if(!loginStatus)
                navigate('/login');
        }
        loginStatusCheck();
    }), [];

    return(
        <>
            <Header></Header>
            <Content pageTitle={"Add Post"}></Content>
        </>
    );
}

export default AddPost;