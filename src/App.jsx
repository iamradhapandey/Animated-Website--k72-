import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Project from './pages/Project'
import Angency from './pages/Angency'

const App = () => {
  return (
    <div className=" text-9xl text-amber-300">
      <Routes>
        <Route path='/' element={<div className='text-black'>Home</div>}/>
        <Route path='/project' element={<div>Project</div>}/>
        <Route path='/angency' element={<div>Angency</div>}/>
      </Routes>
    </div>
  )
}

export default App