import Sidebar from "./Sidebar";
import AllPosts from "./AllPosts";
import PostForm from "./PostForm";
import Home from "./Home";

function Content(props){
    return(
        <>
            <div className="grid grid-cols-[auto_1fr]">
                <Sidebar></Sidebar>
                {
                    (props.pageTitle == 'Home') && 
                        <Home></Home>
                }
                {
                    (props.pageTitle == 'Posts') && 
                        <AllPosts></AllPosts>
                }
                {
                    (props.pageTitle == 'Add Post') && 
                        <PostForm></PostForm>
                }
            </div>
        </>
    );
}

export default Content;