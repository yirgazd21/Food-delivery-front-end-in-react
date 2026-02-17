import React, { useState } from 'react'
import './logsign.css'

const LogSign = ({ setLogstate }) => {
  const [active, setActive] = useState('log-in')

  return (
    <div className='log-sign'>
      <form className="log-form">

        <div className="hed">
          <h3>{active === 'log-in' ? 'Log In' : 'Sign Up'}</h3>
          <p className="cross" onClick={() => setLogstate(false)}>✖</p>
        </div>

        {active === 'sign-up' && (
          <input type="text" placeholder='Name' required />
        )}

        <input type="email" placeholder='Email' required />
        <input type="password" placeholder='Password' required />

        <button type="submit">
          {active === 'log-in' ? 'Log In' : 'Sign Up'}
        </button>

        <div className="terms">
          <input type="checkbox" required />
          <span>Agree to terms and conditions</span>
        </div>

        <div className="switch">
          {active === 'log-in' ? (
            <p>
              Don't have an account?
              <span onClick={() => setActive('sign-up')}> Sign up</span>
            </p>
          ) : (
            <p>
              Already have an account?
              <span onClick={() => setActive('log-in')}> Log in</span>
            </p>
          )}
        </div>

      </form>
    </div>
  )
}

export default LogSign
