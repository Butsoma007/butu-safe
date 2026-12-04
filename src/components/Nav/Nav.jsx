import React from 'react'
import { NavLink } from 'react-router-dom'
import './Nav.css'
import { IoNotificationsOutline, IoSettingsOutline } from 'react-icons/io5'
import { FaRegCircleUser } from 'react-icons/fa6'

const Nav = () => {
    return (
        <>
            <nav>
                <div className="logo">
                    <img src="/Butu_Safe_transparent.png" alt="Logo" />
                </div>
                <div className='navigate'>
                    <NavLink to="/home" className={({ isActive }) => isActive ? "active" : "dash"}>Dashboard</NavLink>
                    <NavLink to="/withdraw" className={({ isActive }) => isActive ? "active" : "with"}>Withdraw</NavLink>
                    <NavLink to="/transaction" className={({ isActive }) => isActive ? "active" : "trans"}>Transactions</NavLink>
                </div>
                <div className="acct">
                    <div className="set"><IoSettingsOutline size={25} /></div>
                    <div className="bell"><IoNotificationsOutline size={25} /></div>
                    <div className="profile"><FaRegCircleUser size={25} /></div>
                </div>
            </nav>
        </>
    )
}

export default Nav