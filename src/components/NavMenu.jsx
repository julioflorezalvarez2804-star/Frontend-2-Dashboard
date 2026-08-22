function NavMenu() {
    return (
        <nav className="bg-white border-b border-gray-200 p-4 flex-1">
            <ul className="flex flex-col space-y-z">
                <li>
                    <a href="/" className="text-gray-700 hover:text-blue-500">
                    Dashboard
                    </a>
                </li>
                <li>
                    <a href="courses" className="text-gray-700 hover:text-blue-500">
                        Cursos
                    </a>
                </li>
                <li>
                    <a href="/students" className="text-gray-700 hover.text-blue-500">
                       Estudiantes
                    </a>
                </li>
                <li>
                    <a href="/enrollments" className="text-gray-700 hover.text-blue-500">
                       Matriculas
                    </a>
                </li>

            </ul>
        </nav>
    );

}

export default NavMenu;