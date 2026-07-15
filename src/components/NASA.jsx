import { useState, useEffect, useContext } from 'react';
import {CounterContext} from "../context/CounterContext.jsx";

export function Task (props){
    return <div>
        <p>{props.msg}</p>
    </div>
}

export function Clicker (){
    const { increment, decrement, count } = useContext(CounterContext);

    return (
        <button onClick={increment}>
            You pressed me {count} times
        </button>
    );
}

export function TreeClicker (props){

    const buttonStyle = {
        backgroundColor: '#007BFF',
        color: 'white',
        borderRadius: '8px',
        padding: '10px 20px',
        border: 'none',
        cursor: 'pointer',
    };

    const { increment, decrement, count } = useContext(CounterContext);

    return (
        <div>
            <button onClick={increment} style={buttonStyle}>CLICK ME !!!!</button>

            <div>
                <p>{count}</p>
                <p>{props.msg}</p>
            </div>
        </div>
    );
}
