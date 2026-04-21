import SignDocument from "../Components/SignDocument";

function Home(){
    return(
        <>
            <div className="w-3xl m-10 p-10  mx-auto text-left bg-gray-800 rounded-2xl">
                    <h2 className="text-amber-50!">Home</h2>
                    <SignDocument/>
            </div>
        </>
    )
}

export default Home;