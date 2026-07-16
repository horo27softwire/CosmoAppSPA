import {useContext} from "react";
import {CounterContext} from "../context/CounterContext.jsx";

function Component1(){
    return (
        <div>
            <Component2></Component2>
            <Component3></Component3>
        </div>
    );
}
function Component2(){

    const buttonStyle = {
        backgroundColor: '#007BFF',
        color: 'white',
        borderRadius: '8px',
        padding: '10px 20px',
        border: 'none',
        cursor: 'pointer',
    };

    const { increment } = useContext(CounterContext);

    return (
        <div>
            <button onClick={increment} style={buttonStyle}>CLICK ME !!!!</button>
        </div>
    );
}

function Component3(){
    return (
        <div>
            <Component4></Component4>
            <p>Numeber of Clicks</p>
        </div>
    );
}

function Component4(){

    const { count } = useContext(CounterContext);

    return (
        <p>{count}</p>
    );
}

export function TreeClicker (){

    return (
        <Component1></Component1>
    );
}