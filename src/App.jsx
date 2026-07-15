import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import React from "react"

import {Clicker, Task, TreeClicker} from './components/NASA.jsx'
import {CounterProvider} from "./context/CounterContext.jsx";

function App() {
  // const [count, setCount] = useState(0)

    return (
        <CounterProvider>
            <Task msg="Counter Value"></Task>
            <Clicker id = '3'></Clicker>
            <TreeClicker msg="Counter Value"></TreeClicker>
        </CounterProvider>
  )
}

export default App
