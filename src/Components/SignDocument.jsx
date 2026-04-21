import { Dialog, DialogPanel, DialogTitle, DialogBackdrop } from "@headlessui/react";
import { useState, useRef } from "react";

function SignDocument(){
    const [showDialog, setshowDialog] = useState(false);
    const [signupProgress, setSignUpProgress] = useState("");
    const progressRef = useRef();

    const signupProgressList = ['Signature generation\n', 'Signature verification\n', 'Broadcasting signature\n', 'Broadcasting success\n'];

    var index = 0;
    const signupHandler = ()=>{
        setshowDialog(true);
    }

    const onFormSubmit =(e) => {
        e.preventDefault();
    }

    const acceptHandler = (e) => {
        setshowDialog(false);
        const showProgressInterval = setInterval((e)=>{
            if(index >= signupProgressList.length)
                clearInterval(showProgressInterval);
            else{
                progressRef.current.value += signupProgressList[index++];
            }
        }, 2000);
    }

    return(
        <>
            <div>
                <form onSubmit={onFormSubmit}>
                    <p>
                        Please initiate the document sign process.
                    </p>
                    <button onClick={signupHandler} className="border-2 p-2 cursor-pointer hover:bg-gray-950">Initiate Document Signup</button>
                </form>
                <div>
                    <textarea className="text-amber-50! border-2 w-full mt-5 h-60" readOnly ref={progressRef}>
                    </textarea>
                </div>
            </div>
            <Dialog open={showDialog} onClose={setshowDialog} className="rounded-2xl p-3 absolute top-60 left-110 bg-gray-700">
                <DialogPanel>
                    <DialogBackdrop className="text-amber-50!"></DialogBackdrop>
                    <DialogTitle className="text-amber-500!">Accept Document Signup</DialogTitle>
                    <p className="text-amber-50! mt-6!">
                        Please initiate the document sign process by clicking the Accept.
                    </p>
                    <button onClick={acceptHandler} className="mt-6 border-2 p-2 cursor-pointer text-amber-50! hover:bg-gray-950">Accept</button>
                </DialogPanel>
            </Dialog>
        </>
    )
}

export default SignDocument;