import { useState } from 'react'
import NavBar from './components/NavBar'
import './App.css'
import Input from './components/Input'
import Button from './components/Button'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Product from './pages/Product'
import Cart from './pages/Cart'
import NotFound from './pages/NotFound'
import { useEffect } from 'react'



function App() {
  const navigate = useNavigate()


  const [currentUser, setCurrentUser] = useState(null)

  const handleLogin = (user) => {
    setCurrentUser(user)
  }
  const handleLogout = () => {
    setCurrentUser(null)
    navigate('/login')

  }

  return (
    <>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
        <NavBar currentUser={currentUser} handleLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login currentUser={currentUser} onLogin={handleLogin} />} />
          <Route path="/register" element={<Register currentUser={currentUser} onRegister={handleLogin} />} />


          <Route path="/product" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />

        </Routes>
      </div>

    </>
  )
}

export default App