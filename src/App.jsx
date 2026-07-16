import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import React from "react"

import {Clicker} from './components/Clicker.jsx'
import {TreeClicker} from "./components/TreeClicker.jsx";
import {CounterProvider} from "./context/CounterContext.jsx";
import {CosmoForm} from "./components/CosmoForm.jsx";
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'

function App() {

    return (
        <CounterProvider>
            <Router>
                <h1>Counter game, choose your counter</h1>
                <Routes>
                    <Route path="/counter1" element={<Clicker/>}/>

                    <Route path="/counter2" element=<TreeClicker/>/>

                    <Route path="/query" element=<CosmoForm/>/>

                    <Route path="*" element=
                        {
                            <div>
                                <div>Sorry that page doesnt exist</div>
                                <Link to="/counter1">Go to the first counter<br/></Link>
                                <Link to="/counter2">Go to the second counter</Link>
                            </div>
                        }
                    />
                </Routes>
            </Router>
        </CounterProvider>
  )
}

export default App
