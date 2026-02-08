import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
const LoginPopup = ({setShowLogin}) => {

    const[currenState, setCurrentState]= useState("Login")

  return (
    <div className='login-popup'>
      <form className='login-popup-container'>
        <div className="login-popup-title">
            <h2>{currenState}</h2>
            <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-input">
            {currenState==="Login"?<></>:<input type='text' placeholder='Your name' required/>}
            
            <input type='email' placeholder='Your email' required/>
            <input type='password' placeholder='Password' required/>

        </div>
        <button>{currenState==="Sign up"?"Create account":"Login"}</button>
        <div className="login-popup-condition">
            <input type='checkbox' required />
            <p>By continuing, I agree to the terms of use & privacy Policy</p>
        </div>
        {currenState==="Login"
        ?<p>Create a new account? <span onClick={()=>setCurrentState("Signup")}>Click Here</span></p>
        :<p>Already have an account? <span onClick={()=>setCurrentState("Login")}>Login Here</span></p>
        }
        
      </form>
    </div>
  )
}

export default LoginPopup
