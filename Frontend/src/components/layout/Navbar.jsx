import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="container">
                <h2>Kanbo</h2>
                <div className="nav-links">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/project">Projects</NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;