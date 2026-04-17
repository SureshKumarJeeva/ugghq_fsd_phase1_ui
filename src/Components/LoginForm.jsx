import { useEffect, useState } from "react";
import { userLogin } from "../api/UserAPI";
import {useNavigate} from 'react-router-dom';

function LoginForm() {

    const [passError, changePassError] = useState("");

    const navigate = useNavigate();

    //form submit handler for validation and calling login endpoint
    async function submitHandler(e){
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newUser = {'email': formData.get('email'), 'password':formData.get('password')};
        const responseData = await userLogin(newUser);
        if(responseData.status == 'error'){
            if(responseData.errors)
                alert(responseData.errors.name)
            else if(responseData.message)
                alert(responseData.message)
        }
        else if(responseData.status == 'success'){
            //redirect to home page
            navigate('/dashboard', {replace:true});
        }
    }

    return(
        <>
          <h2 className='text-amber-500!'>UGGHQ FSD Phase 1</h2>

            <form onSubmit={submitHandler} className='mt-10 border-b-gray-700 rounded-2xl bg-gray-800 border-2 w-min p-10 align-middle mx-auto'>
                <h2 className="text-amber-50!">Login</h2>
                <div className="mx-auto  mt-4">
                    <div>
                        <label>Email</label>
                        <input type="email" name="email" required className='border-2 p-1'/>
                        <label>Password</label>
                        <input type="password" name="password" required className='border-2 p-1'/>
                        <label className="text-red-400 text-xs">{passError}</label>
                        <div className='flex gap-4 pt-2'>
                            <a href='/' className='ml-auto text-amber-500'>Signup</a>
                            <input  type="submit" value='Submit' className='border-2 p-1 cursor-pointer hover:bg-gray-950'/>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}
export default LoginForm;