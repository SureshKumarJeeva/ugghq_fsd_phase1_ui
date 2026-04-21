import { createPostAPI } from "../api/UserAPI";
import { useState} from 'react';
import {useNavigate} from 'react-router-dom';

function PostForm(){

    const [hasError, setError] = useState("");
    const [submitMessage, setMessage] = useState("");
    const navigate = useNavigate();
    const handleFormSubmit = async (e)=>{
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const newPost = {'title': formData.get('title'), 'post': formData.get('description')};
            try{
                const responseData = await createPostAPI(newPost);
                if(responseData.status && responseData.status == 'error'){
                    let errorMsg = "";
                    Object.entries(responseData.errors).map(([Key,value]) => (
                        errorMsg += value
                    ));
                    setError(errorMsg);
                    setMessage("");
                }
                else if(responseData.status && responseData.status == 'success'){
                    e.target.reset();
                    setError("");
                    setMessage("Posted successfully");
                }
            }catch(error){
                if(error.message == "Login Expired")
                        navigate('/login');
                setError(error.message);
                setMessage("");
            }
    };
    
    return(
        <>
        <div className="w-2xl m-10 p-10  mx-auto bg-gray-800 rounded-2xl">
            <form onSubmit={handleFormSubmit} >
                <h2 className="text-amber-50!">Add Post</h2>
                <div className="text-left flex flex-col">
                    <label>Title</label>
                    <input type="text" name="title" required minLength={10} className='ml-1 border-2 p-1'/>
                    <label className="mt-5">Description</label>
                    <textarea className="border-2 p-1 h-50" required minLength={10} name="description"></textarea>
                    <div className='flex gap-4 pt-2'>
                        <input  type="submit" value='Submit' className='border-2 p-1 cursor-pointer hover:bg-gray-950'/>
                        <label className="text-red-400 text-xs">{hasError}</label>
                        <label className="text-green-500 text-xs">{submitMessage}</label>
                    </div>
                </div>
            </form>
        </div>
        </>
    );
}

export default PostForm;