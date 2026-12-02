import { NavLink } from 'react-router-dom';
import './NavBar.css';

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar__title">Form Builder POC</div>
      <nav className="navbar__links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          Saved Forms
        </NavLink>
        <NavLink to="/builder" className={({ isActive }) => isActive ? 'active' : ''}>
          New Form
        </NavLink>
      </nav>
    </header>
  );
}