
import { Link } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Sign Up</h1>

        <form className="signup-form">
          <input type="text" placeholder="Enter username" />

          <input type="email" placeholder="Enter email" />

          <input type="password" placeholder="Enter password" />

          <button type="submit" className="signup-button">
            Sign Up
          </button>
        </form>

        <p className="login-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
