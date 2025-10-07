import React, { useState } from 'react'
import './CSS/LoginSignup.css'
import Footer from '../components/Footer/Footer'

export const LoginSignup = () => {

  const [state, setState] = useState("Login");

  return (
    <div>
      <div className='loginsignup'>
        <div className="loginsignup-container">
          <h1>{state}</h1>
          <div className="loginsignup-fields">
            {state==="Sign Up"?<input type="text" placeholder='Your Name' />:<></>}
            <input type="email" placeholder='Email Address' />
            <input type="password" placeholder='Password' />
          </div>
          <button>Continue</button>
          <p className="loginsignup-login">
            {state==="Sign Up"
            ?"Already have an account? "
            :"Create an account? "}
            <span onClick={()=>{state==="Login"?setState("Sign Up"):setState("Login")}}>
              {state==="Sign Up"?"Login here":"Click here"}
            </span>
          </p>
          <div className="loginsignup-agree">
            <input type="checkbox" name='' id='' />
            <p>By continuing, I agree to the terms of use & privacy policy.</p>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default LoginSignup