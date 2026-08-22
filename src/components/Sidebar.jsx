import { NavLink } from 'react-router-dom'
import AppLogo from './AppLogo'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/students', label: 'Estudiantes' },
  { to: '/courses', label: 'Cursos' },
  { to: '/enrollments', label: 'Matrículas' },
]

function Sidebar() {
  return (
    <aside className="h-screen w-60 bg-white border-r border-slate-200 flex flex-col">
      <div className="px-6 py-5 border-b border-slate-100 flex flex-col items-center text-center">
        <AppLogo size={36} />
        <div className="font-semibold text-slate-800 text-sm mt-2">
          Sistema de Gestión de Cursos
        </div>
      </div>

      <nav className="flex-1 px-3 py-4">
        <ul className="flex flex-col gap-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
