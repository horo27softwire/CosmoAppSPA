import { useState, useEffect, useContext } from 'react';
import {CounterContext} from "../context/CounterContext.jsx";

export function Clicker (){
    const { increment, count } = useContext(CounterContext);

    return (
        <button onClick={increment}>
            You pressed me {count} times
        </button>
    );
}
