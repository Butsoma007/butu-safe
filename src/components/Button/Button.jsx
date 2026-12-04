import React from 'react'
import './Button.css'
import { NavLink } from 'react-router-dom'

const Button = ({ btnName, icon, width, height, bgColor, fontSize }) => {
  return (
    <NavLink to="/home" className='btn' style={{fontSize:fontSize, width:width, height: height, backgroundColor: bgColor}}>
      {icon}
      {btnName}
    </NavLink>
  )
}

export default Button