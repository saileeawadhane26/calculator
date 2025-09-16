import React from 'react'
import './Navbar.css'
import logo from'../../assets/logo-c.jpg'
import Aas from '../../assets/Aas.jpg'

const Navbar = () => {
  return (
    <nav className='container dark-nav'>
        <img src ={Aas} alt="" className='logo'/>
        <ul>
            <li><b>Home </b></li>
            <li><b>Program</b></li>
            <li><b>About us</b></li>
            <li><b>Campus</b></li>
            <li><b>Testimonials</b></li>
            <li><button className='btn'><b>Contact us</b></button></li>
        </ul>

    </nav>
  )
}

export default Navbar