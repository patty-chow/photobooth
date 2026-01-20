import { NavLink } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="main-nav glass">
      <div className="nav-logo">
        <NavLink to="/" className="logo-link">
          <span className="logo-icon">📸</span>
          <span className="logo-text">PattyBooth</span>
        </NavLink>
      </div>
      
      <ul className="nav-links">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            end
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/booth" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Booth
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/about" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
