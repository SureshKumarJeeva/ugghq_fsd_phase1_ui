import React, { useState, useCallback, useMemo, useEffect } from "react";
import { fetchPostsAPI } from "../api/UserAPI";
import { TrashIcon, PencilSquareIcon, EyeIcon } from "@heroicons/react/24/outline";
import {useNavigate} from 'react-router-dom';
import { Dialog, DialogPanel } from "@headlessui/react";

const PostsList = React.memo(({posts, onselect})=>{
    let count = 0;
    const maxLength = 20;
    console.log("memo");
    return(
        <>
            {
               Object.entries(posts).map(([key, value]) => (
                        <div className="flex flex-row">
                            <label>{++count}</label>
                            <label>{value.title}</label>
                            <label>{value.post + "..."}</label>
                            <div>
                                {value.user_id}
                            </div>
                        </div>    
               ))
            }
        </>
    );
});

function AllPosts(props){

    const [hasError, setError] = useState("");
    const [hasMessage, setMessage] = useState("");

    const [newpostList, setNewPostsList] = useState("");
    const navigate = useNavigate();
    const fetchdata = useCallback(async ()=>{
            try{
                    const responseData = await fetchPostsAPI();
                    if(responseData.status && responseData.status == 'error'){
                        setError(responseData.errors);
                        setMessage("");
                    }
                    else if(responseData.status && responseData.status == 'success'){
                        setNewPostsList(responseData.data);
                    }
                }catch(error){
                    if(error.message == "Login Expired")
                        navigate('/login');
                    setError(error.message);
                    setMessage("");
                }
        }, []);

        useEffect(()=>{
            fetchdata();
        }, [fetchdata])

    
    let count = 0;
    return(
        <>
        <div className="w-3xl m-10 p-10 max-h-100  mx-auto bg-gray-800 rounded-2xl flex flex-col">
            {/* <PostsList posts={props.passPostListtoChild} onselect={handleclick}/> */}
            <h2 className="text-amber-50!">All Posts</h2>
            <div className="flex flex-row border-2 ">
                <label className="w-20 border-r-2 border-amber-50 text-amber-500">Sl No</label>
                <label className="w-40 border-r-2 border-amber-50 text-amber-500">Title</label>
                <label className="w-70 border-r-2 border-amber-50 text-amber-500">Post Content</label>
                <label className="w-35 border-amber-50 text-amber-500">Actions</label>
            </div>
            <div className="overflow-y-auto">
            {
                
                Object.entries(newpostList).map(([key, value]) => {
                    let uid = newpostList.u;
                    let showOptions = (uid == value.user_id);
                    if(key != 'u')
                    return(
                        <div key={key} className="flex flex-row border-2">
                            <label className="w-20 border-r-2 ">{++count}</label>
                            <label className="w-40 border-r-2 text-left p-1">{value.title}</label>
                            <label className="w-70 border-r-2 text-left p-1">{value.post + "..."}</label>
                            {showOptions && 
                            <div  className="w-35 flex flex-row justify-center gap-2">
                                <TrashIcon className="w-5 cursor-pointer"/>
                                <PencilSquareIcon className="w-5 cursor-pointer"/>
                                <EyeIcon className="w-5 cursor-pointer"/>
                            </div>
                            }
                        </div>    
                    )
                })
            }
                <label className="text-red-400 text-xs">{hasError}</label>
                <label className="text-green-500 text-xs">{hasMessage}</label>
            </div>
        </div>
        </>
    );
}

export default AllPosts;