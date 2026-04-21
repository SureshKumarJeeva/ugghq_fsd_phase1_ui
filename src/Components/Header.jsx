import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState, useContext } from "react";
import {replace, useNavigate} from 'react-router-dom';
import { Link } from "react-router-dom";
import { logoutAPI } from "../api/UserAPI";
import { APPContext } from "../Global/AppContextProvider";

function Header(props){
    const [showDialog, setShowDialog ] = useState(false);
    const navigate = useNavigate();
    const {username, setUsername} = useContext(APPContext);

    function openDialog(){
        if(showDialog)
            setShowDialog(false);
        else
            setShowDialog(true);
    }

    const logoutHandler = async () => {
        try{
            const response = await logoutAPI();
            if(response.status && response.status == 'success')
                navigate("/logout", {replace:true});
            else{
                alert("Facing internal issue");
            }
        }catch(error){
            alert(error.message);
        }
    }
    return(
        <>
            <div className="h-10 bg-gray-700 grid grid-cols-[auto_1fr]">
                <div className="pl-10 p-2">
                    <h2 className='text-amber-500! '>{import.meta.env.VITE_APP_TITLE}</h2>
                </div>
                <div className="flex flex-row-reverse p-1 pr-6">
                    <img src="./src/assets/avatar4.png" className="rounded-2xl h-7 cursor-pointer" onClick={openDialog}/>
                    <h3 className="p-1 ">Welcome {username}</h3>
                </div>
            </div>
            <Dialog className="absolute rounded-xs bg-gray-700 border-0 right-3 top-11 w-30 h-25 backdrop-opacity-100" open={showDialog} onClose={setShowDialog}>
                <DialogBackdrop className=""/>
                <DialogPanel>
                    <DialogTitle className="text-amber-50! text-xs! p-2 border-b-2 border-gray-500">Profile</DialogTitle>
                    <div className="">
                        <ul>
                            <li className="border-b-2 border-gray-500 pl-4">
                                <label className="text-xs text-amber-500 cursor-pointer">Edit</label>
                            </li>
                            <li className=" pl-4">
                                <label className="text-xs text-amber-500 cursor-pointer" onClick={logoutHandler}>Logout</label>
                            </li>
                        </ul>
                    </div>
                </DialogPanel>
            </Dialog>
        </>
    );
}

export default Header;