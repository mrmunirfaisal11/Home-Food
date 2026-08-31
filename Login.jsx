import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });

    if (email && password) {
    
      localStorage.setItem('userEmail', email);

      navigate('/dashboard');
    }
  };

  return (
    <div className="login-wrapper">
      <h1>Welcome To My Login Page</h1>

      <div className="login-card">
        <div className="login-header">
          <h2>Login</h2>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="text"
              value={email}
              id="email-input"
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              required
            />
            <label htmlFor="email-input">Email Address & Number</label>
          </div>

          <div className="input-group">
            <input
              type="password"
              value={password}
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              required
            />
            <label htmlFor="password">Password</label>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>


        </form>

      </div>
    </div>
  );
}

export default Login;