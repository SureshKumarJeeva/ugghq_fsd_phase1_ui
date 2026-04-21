import { Link } from "react-router-dom";

function Sidebar(){
    return(
        <>
            <div className="h-[calc(100dvh-47px)] w-fit bg-gray-800 p-7">
                <ul className="text-left cursor-pointer">
                    <li className="p-1">
                        <Link to="/dashboard" className="text-sm">Home</Link>
                    </li>
                    <li className="p-1">
                        <Link to="/posts" className="text-sm">Posts</Link>
                    </li>
                    <li className="p-1">
                        <Link to="/addpost" className="text-sm">Add Post</Link>
                    </li>
                </ul>
            </div>
        </>
    );
}

export default Sidebar;