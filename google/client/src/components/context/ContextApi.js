import {  createContext, useContext } from "react";

export const searchData = createContext();

export const searchDataProvider = async ({children})=>{


    return (
        <searchData.Provider value={}>
{children}
        </searchData.Provider>

    )

}

export const useSearchData = () => useContext(searchData);
