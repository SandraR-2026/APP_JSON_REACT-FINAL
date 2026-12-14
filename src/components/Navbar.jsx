import { NavLink } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar__list">
        <li>
          <NavLink to="/" className="navbar__link">
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/usuarios" className="navbar__link">
            Usuarios
          </NavLink>
        </li>
        <li>
          <NavLink to="/publicaciones" className="navbar__link">
            Publicaciones
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
