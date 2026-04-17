
function Header(props){
    return(
        <>
            <div className="h-fit">
                <h2 className="content-start">Welcome {props.name}</h2>
            </div>
        </>
    );
}

export default Header;