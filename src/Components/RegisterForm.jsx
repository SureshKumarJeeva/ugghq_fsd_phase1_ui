import { useEffect, useState, useContext } from "react";
import { registerUser } from "../api/UserAPI";
import {useNavigate} from 'react-router-dom';
import { APPContext } from "../Global/AppContextProvider";

function RegisterForm() {

    const [password, changePassword] = useState("");
    const [confirmPassword, changeConfirmPass] = useState("");
    const [passError, changePassError] = useState("");
    const {username, setUsername} = useContext(APPContext);

    const navigate = useNavigate();

    //Controlled componet for binding value change event
    function passwordHandler(e){
        const newVal = e.target.value;
        changePassword(newVal);
    }

    //Controlled componet for binding value change event
    function confirmPassHandler(e){
        const newVal = e.target.value;
        changeConfirmPass(newVal);
    }

    //Controlled componet - identify password mismatch
    useEffect(() => {
        (password != confirmPassword) ? changePassError("Password Mismatch") : changePassError("");
    },[password, confirmPassword]);

    //form submit handler for validation and calling register endpoint
    async function submitHandler(e){
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        if(formData.get('password') != formData.get('confirm-password')) return false;

        const newUser = {'name': formData.get('fullname'), 'email': formData.get('email'), 'password':formData.get('password')};
        const responseData = await registerUser(newUser);
        if(responseData.status == 'error'){
            let errorMsg = "";
            Object.entries(responseData.errors).map(([Key,value]) => (
                errorMsg += value
            ));
            changePassError(errorMsg);
        }
        else if(responseData.status == 'success'){
            //redirect to home page
            setUsername(responseData.data);
            navigate('/dashboard', {replace:true});
        }
    }

    return(
        <>
          <h2 className='text-amber-500! pt-10'>UGGHQ FSD Phase 1</h2>

            <form onSubmit={submitHandler} className='mt-10 border-b-gray-700 rounded-2xl bg-gray-800 border-2 w-min p-10 align-middle mx-auto'>
                <h2 className="text-amber-50!">Register</h2>
                <div className="mx-auto  mt-4">
                    <div>
                        <label>Fullname</label>
                        <input type="text" name="fullname" required minLength={2}  className='border-2 p-1'/>
                        <label>Email</label>
                        <input type="email" name="email" required className='border-2 p-1'/>
                        <label>Password</label>
                        <input type="password" name="password" required minLength={8} onChange={passwordHandler} value={password} className='border-2 p-1'/>
                        <label>Confirm Password</label>
                        <input type="password" name="confirm-password" required onChange={confirmPassHandler} value={confirmPassword} className='border-2 p-1'/>
                        <label className="text-red-400 text-xs">{passError}</label>
                        <div className='flex gap-4 pt-2'>
                            <a href='/login' className='ml-auto text-amber-500'>Signin</a>
                            <input  type="submit" value='Submit' className='border-2 p-1 cursor-pointer hover:bg-gray-950'/>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default RegisterForm;