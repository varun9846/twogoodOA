'use client'
import React, { useState, createContext } from "react";

interface Token {
    token: string,
    expiresIn: number
}
interface State {
     loading: boolean;
     error: string | null;
     data: Token | null
}

interface TokenState extends State {
    setTokenState: React.Dispatch<React.SetStateAction<State>>
}
export const ApiTokenContext = createContext<TokenState | null>({
    loading: false,
    error: null,
    data: null,
    setTokenState: () => {}
})
export default function TokenContext({
    children,
}: {children: React.ReactNode}) {

    const [tokenState, setTokenState ] = useState<State>({
        loading: false,
        error: null,
        data: null,
        
    })
    return (

        <ApiTokenContext.Provider value={{
            ...tokenState,
            setTokenState
        }}>{children}</ApiTokenContext.Provider>
        )
        
}