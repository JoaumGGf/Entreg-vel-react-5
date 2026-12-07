import { Link } from "react-router-dom";

function CardCurso({ curso }) {

    return (
        <article className="bg-white rounded-xl shadow-md
                            p-6 flex flex-col">

            <div className="bg-indigo-50 rounded-lg
                            text-center text-6xl p-8 mb-4">

                {curso.icone}

            </div>

            <h2 className="text-xl font-bold mb-2">
                {curso.nome}
            </h2>

            <p className="text-gray-600 mb-4">
                {curso.descricao}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">

                <span className="bg-blue-100 text-blue-800
                                 px-3 py-1 rounded-full text-sm">
                    {curso.duracao}
                </span>

                <span className="bg-green-100 text-green-800
                                 px-3 py-1 rounded-full text-sm">
                    {curso.nivel}
                </span>

            </div>

            <Link
                to={`/curso/${curso.id}`}
                className="mt-auto block text-center bg-indigo-600
                           hover:bg-indigo-700 text-white
                           font-medium py-3 rounded-lg"
            >
                Ver detalhes
            </Link>

        </article>
    );
}

export default CardCurso;