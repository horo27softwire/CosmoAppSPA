import React, {createContext, useContext, useState} from 'react'

export const CounterContext = createContext({});

export const CounterProvider = ({ children }) => {

    const [count, setCount] = useState(Number(localStorage.getItem('count') || 0));

    async function increment() {
        const newVal = count + 1;
        console.log("Increment from context")
        localStorage.setItem('count', newVal.toString());
        setCount(newVal);
    }

    function decrement() {
        const newVal = count - 1;
        localStorage.setItem('count', newVal.toString());
        setCount(newVal);
    }
    return (
        <CounterContext.Provider value={{ increment, decrement, count }}>
            {children}
        </CounterContext.Provider>
    );
};