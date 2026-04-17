import { createContext, useState, useEffect } from "react";
// import { checkLogin } from '../api/UserAPI';

export const APPContext = createContext();

export const APPContextProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <APPContext.Provider value = {{ isLoggedIn, setIsLoggedIn }}> 
            {children}
        </APPContext.Provider>
    );
};  