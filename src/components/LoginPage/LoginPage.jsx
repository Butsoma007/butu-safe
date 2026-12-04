import { CheckCircle2 } from 'lucide-react'
import React from 'react'
import { FiMail } from 'react-icons/fi'
import './LoginPage.css'
import Button from '../Button/Button'
import { FcGoogle } from 'react-icons/fc'
import { FaFacebook } from 'react-icons/fa'
import { IoLogoApple } from 'react-icons/io'
import { useNavigate } from 'react-router-dom'


const LoginPage = () => {

     const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        // Your login authentication logic goes here.

        // Navigate after successful login
        navigate("/home");
    };

    return (
        <div className='main'>
            <div className="cont-1">
                <div className="logo-brand">
                    <img src="/Butu_Safe_transparent.png" alt="Butu Safe" />
                    <h2>Butu Safe</h2>
                </div>
                <form onSubmit={handleLogin}>
                    <h2>Welcome Back</h2>
                    <p>Welcome Back. Please log in you details.</p>
                    <div className="sign">
                        <div className="sign-in">Sign-In</div>
                        <div className="sign-up">Sign-Up</div>
                    </div>
                    <div className='email'>
                        <div className="email-icon">
                            <FiMail size={25} style={{ color: 'whitesmoke' }} />
                        </div>

                        <div className="email-content">
                            <label htmlFor="email">Email Address</label>

                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email"
                                defaultValue="ialirezamp@gmail.com"
                            />
                        </div>

                        <CheckCircle2
                            className="email-check"
                            size={17}
                        />
                    </div>
                    <Button btnName={"Continue"} bgColor={"#f2b90c"} width={"300px"} height={"50px"}/>
                    <div className="summary">
                        Or Continue with
                    </div>
                    <div className="social">
                        <FcGoogle size={40} />
                        <FaFacebook fill='blue' size={40} />
                        <IoLogoApple size={40} color='whitesmoke' style={{ backgroundColor: 'black', borderRadius: '50%' }} />
                    </div>
                </form>

                <p>Your Finances Are in Safe Hands.

                    Your security matters to us. Butu Safe is committed to protecting your information, maintaining transparency, and giving you the confidence to manage your finances with peace of mind.

                    Secure today. Confident tomorrow.</p>
            </div>
            <div className="cont-2">
                <video autoPlay loop muted playsInline>
                    <source src="/neon.mp4" type="video/mp4" />
                </video>
            </div>
        </div>
    )
}

export default LoginPage