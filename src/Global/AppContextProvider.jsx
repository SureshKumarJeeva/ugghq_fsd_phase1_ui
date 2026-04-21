import { createContext, useState, useEffect } from "react";
// import { checkLogin } from '../api/UserAPI';

export const APPContext = createContext(null);

export const APPContextProvider = ({ children }) => {
    const [username, setUsername] = useState("");

    return (
        <APPContext.Provider value={{ username, setUsername }}> 
            {children}
        </APPContext.Provider>
    );
};  