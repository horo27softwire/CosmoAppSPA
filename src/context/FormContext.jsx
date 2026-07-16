import React, {createContext, useContext, useState} from 'react'

export const FormContext = createContext({});

export const FormProvider = ({ children }) => {

    const [query, setQuery] = useState('Today');

    function increment() {

    }

    return (
        <FormContext.Provider value={{ increment, count }}>
            {children}
        </FormContext.Provider>
    );
};