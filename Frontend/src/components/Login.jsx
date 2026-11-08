import { Link } from 'react-router-dom'
import './Login.css'
const Login = () => {
  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Log-In</h1>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input id="username" type="text" />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" />
        </div>
        <button className="login-button">Log-In</button>
        <p className="signup-text">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
