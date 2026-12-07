import { Link } from "react-router-dom";

function NotFound() {

    return (
        <section className="text-center py-24 px-6">

            <h1 className="text-8xl font-bold text-indigo-600">
                404
            </h1>

            <h2 className="text-3xl font-bold mt-4 mb-4">
                Página não encontrada
            </h2>

            <p className="text-gray-600 mb-8">
                A página que você está procurando não existe.
            </p>

            <Link
                to="/"
                className="bg-indigo-600 hover:bg-indigo-700
                           text-white px-6 py-3 rounded-lg"
            >
                Voltar para Home
            </Link>

        </section>
    );
}

export default NotFound;