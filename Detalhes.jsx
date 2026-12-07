import { useParams, Link } from "react-router-dom";

import cursos from "../data/cursos";

function Detalhes() {

    const { id } = useParams();

    const curso = cursos.find(
        item => String(item.id) === id
    );

    if (!curso) {

        return (
            <section className="text-center py-20 px-6">

                <h1 className="text-3xl font-bold mb-4">
                    Curso não encontrado
                </h1>

                <p className="text-gray-600 mb-6">
                    Não existe um curso com o ID {id}.
                </p>

                <Link
                    to="/cursos"
                    className="bg-indigo-600 text-white
                               px-6 py-3 rounded-lg"
                >
                    Voltar para os cursos
                </Link>

            </section>
        );
    }

    return (
        <section className="max-w-4xl mx-auto p-6">

            <Link
                to="/cursos"
                className="text-indigo-600 hover:underline"
            >
                ← Voltar para os cursos
            </Link>

            <article className="bg-white rounded-xl
                                shadow-lg p-8 mt-6">

                <div className="bg-indigo-50 rounded-xl
                                text-center text-8xl p-10 mb-6">

                    {curso.icone}

                </div>

                <p className="text-gray-400 text-sm mb-2">
                    ID do curso: {id}
                </p>

                <h1 className="text-4xl font-bold mb-4">
                    {curso.nome}
                </h1>

                <p className="text-gray-600 text-lg mb-6">
                    {curso.descricao}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2
                                gap-4 mb-8">

                    <div className="bg-blue-50 p-4 rounded-lg">

                        <p className="text-blue-700">
                            Duração
                        </p>

                        <p className="text-xl font-bold">
                            {curso.duracao}
                        </p>

                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">

                        <p className="text-green-700">
                            Nível
                        </p>

                        <p className="text-xl font-bold">
                            {curso.nivel}
                        </p>

                    </div>

                </div>

                <h2 className="text-2xl font-bold mb-4">
                    Conteúdo do curso
                </h2>

                <p className="text-gray-600 leading-relaxed">
                    {curso.conteudo}
                </p>

            </article>

        </section>
    );
}

export default Detalhes;