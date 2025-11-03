import Navbar from '../components/navbar/NavBar';
import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import NavbarTwo from '../components/navbartwo/Navbar-two';
import "./layout.css"
function Layout() {
  const [busca, setBusca] = useState("");

  return (
    <div className='layout'>
      <div className='navbar'>
        <Navbar />
      </div>

      <div className='content'>
        <NavbarTwo busca={busca} setBusca={setBusca} />
        <Outlet context={{ busca }} />
      </div>
    </div>
  )
}

export default Layout