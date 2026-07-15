import { useState, useEffect } from 'react';

export function Task (props){
    return <div>
        <title> {props.title_}</title>
        <p>{props.para}</p>
    </div>
}

export function Clicker ({id}){
    const [count, setCount] = useState(Number(localStorage.getItem('count') || 0));

    function handleClick() {
        setCount(count + 1);
    }

    useEffect(() => {
        localStorage.setItem('count', count);
    }, [count]);

    return (
        <button onClick={handleClick}>
            You pressed me {count} times
        </button>
    );
}