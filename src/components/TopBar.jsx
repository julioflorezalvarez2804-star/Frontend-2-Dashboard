import AppLogo from './AppLogo'

function TopBar() {
  return (
    <header className="h-14 bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 flex items-center px-6 shadow-md">
      <AppLogo size={28} />
      <span className="ml-2 font-semibold text-white">Sistema de Gestión de Cursos</span>
    </header>
  )
}

export default TopBar