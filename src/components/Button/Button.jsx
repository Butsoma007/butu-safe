import React from 'react'
import './Button.css'

const Button = ({btnName}) => {
  return (
    <div className='btn'>
        {btnName}
    </div>
  )
}

export default Button