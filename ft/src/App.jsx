import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { PopupProvider } from "./context/PopupContext";
import Home from './pages/Home';


function App() {
  const [count, setCount] = useState(0)

  return (

    <div className='overflow-x-hidden border-red-300'>
       <PopupProvider> 
       <Navbar />

       <Routes>
         <Route path="/" element={<Home />} />
       </Routes>

       <Footer />
       </PopupProvider>

    </div>

  )
}

export default App
