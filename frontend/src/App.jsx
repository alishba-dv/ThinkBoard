import React from 'react'
import { Routes,Route } from 'react-router'
import Homepage from '../src/pages/Homepage.jsx'
import Createpage from './pages/Createpage.jsx'
import Notedetailpage from '../src/pages/notedetailpage.jsx'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <div  className="relative h-full w-full " data-theme="forest">
    < Toaster />


      <Routes>

      <Route path='/' element={<Homepage/>}/>
      <Route path='/create' element={<Createpage/>}/>
      <Route path='/note/:id' element={<Notedetailpage/>}/>
    
     </Routes>
      
      <div className="absolute bottom-0 left-0 w-full h-96
                bg-gradient-to-t from-green-300/30 to-transparent"></div>


    </div>
  )
}

export default App
