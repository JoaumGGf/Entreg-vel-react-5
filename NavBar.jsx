import { NavLink } from "react-router-dom";

function NavBar() {

    function estiloLink({ isActive }) {

        return `px-4 py-2 rounded-lg transition-colors ${
            isActive
                ? "bg-indigo-600 text-white"
                : "text-gray-300 hover:bg-slate-700"
        }`;
    }

    return (
        <header className="fixed top-0 left-0 w-full
                           bg-slate-900 text-white shadow-lg z-50">

            <nav className="max-w-6xl mx-auto h-16 px-4
                            flex items-center justify-between gap-2">

                <h1 className="text-lg sm:text-2xl font-bold">
                    Dev Academy
                </h1>

                <div className="flex gap-2 text-sm sm:text-base">

                    <NavLink to="/" end className={estiloLink}>
                        Home
                    </NavLink>

                    <NavLink to="/cursos" className={estiloLink}>
                        Cursos
                    </NavLink>

                </div>

            </nav>

        </header>
    );
}

export default NavBar;