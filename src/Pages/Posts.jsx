import Header from "../Components/Header";
import Content from "../Components/Content";
import { useEffect, useState } from "react";
import {useNavigate} from 'react-router-dom';
import { checkLogin } from "../api/UserAPI";

function Posts(){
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
            <Content pageTitle={"Posts"}></Content>
        </>
    );
}

export default Posts;