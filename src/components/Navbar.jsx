import { NavLink, Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',        label: 'Home',       end: true },
  { to: '/list',    label: 'Productos'           },
  { to: '/form',    label: 'Agregar'             },
]

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <svg className="logo-mark" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="22" height="22" rx="6" fill="currentColor" />
            <path d="M6 16 L11 6 L16 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 12.5 H14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          Software
        </Link>

        <ul className="navbar-links">
          {NAV_LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
