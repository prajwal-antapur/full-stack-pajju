import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Login from './pages/Login'
import Signin from './pages/Signin'
import Body from './pages/Body'

const App = () => {
  return (
    <div>
      <BrowserRouter>

        <Routes>
          <Route path="/"  element={<Signin />} />
          <Route path="/login"  element={<Login />} />
          <Route path='/body' element={<Body />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App