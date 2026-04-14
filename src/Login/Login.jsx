import React, { useState } from 'react'
import './Login.css'
import logo from '../assets/logo.png'  // Ensure this path exists

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Email: ${email}\nPassword: ${password}`)
    // yaha API call ya authentication logic likh sakte ho
  }

  return (
    <div className="login">
      <div className="login-container">
        <img src={logo} alt="Logo" className="login-logo" />
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
          <div className="login-extra">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>
            <p>Need Help?</p>
          </div>
        </form>
        <p className="login-signup">
          New here? <span>Sign Up</span>
        </p>
      </div>
    </div>
  )
}

export default Login











// <div className='login'>
    //   <img src={logo} className='login-logo' alt="Logo" />
    //   <div className="login-form">
    //     <h1>Sign In</h1>
    //     <form>
    //       <input type="text" placeholder="Your name" />
    //       <input type="email" placeholder="Email" />
    //       <input type="password" placeholder="Password" />
    //       <button type="submit">Login</button>

    //       <div className="form-help">
    //         <div className="remember">
    //           <input type="checkbox" id="remember"/>
    //           <label htmlFor="remember">Remember Me</label>
    //         </div>
    //         <p>Need Help?</p>
    //       </div>
    //     </form>
    //   </div>
    // </div>