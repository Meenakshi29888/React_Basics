import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Reg from './components/Reg'
import Datatable from './components/Datatable'
import DataCard from './components/DataCard'
import NavBar from './components/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path="/" element={<Login/>}/>
          <Route path="/r" element={<Reg/>}/>
          <Route path="/t" element={<Datatable/>}/>
          <Route path="/c" element={<DataCard/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
