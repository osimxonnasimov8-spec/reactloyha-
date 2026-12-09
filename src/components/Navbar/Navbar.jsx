import React, { useState } from 'react'
import './navbar.css'
import icon1 from "../../assets/icon/icon1.svg"
import { FaUser, FaShoppingCart } from 'react-icons/fa';
import { FiSearch } from 'react-icons/fi'


const Navbar = () => {
    return (
        <nav>
            <img src={icon1} alt="Eror" />

            <div className='search-bar'>
                <input type="text" placeholder='Поиск товара' />
                <FiSearch className='search-icon' />
            </div>

            <FaUser className='user-icon' />

            <FaShoppingCart className='cart-icon' />
        </nav>
    )
}

export default Navbar
