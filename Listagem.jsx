import { useState } from "react";

import cursos from "../data/cursos";
import CardCurso from "../components/CardCurso";

function Listagem() {

    const [busca, setBusca] = useState("");

    const cursosFiltrados = cursos.filter(curso =>
        curso.nome.toLowerCase().includes(
            busca.trim().toLowerCase()
        )
    );

    return (
        <section className="max-w-6xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-2">
                Nossos cursos
            </h1>

            <p className="text-gray-600 mb-6">
                Escolha uma tecnologia para começar a estudar.
            </p>

            <input
                type="text"
                aria-label="Buscar curso"
                placeholder="Buscar curso..."
                value={busca}
                onChange={event => setBusca(event.target.value)}
                className="w-full md:w-96 border border-gray-300
                           rounded-lg p-3 mb-8 outline-none
                           focus:ring-2 focus:ring-indigo-500"
            />

            {cursosFiltrados.length === 0 ? (

                <p className="text-gray-500 text-center py-10">
                    Nenhum curso encontrado.
                </p>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2
                                lg:grid-cols-3 gap-6">

                    {cursosFiltrados.map(curso => (

                        <CardCurso
                            key={curso.id}
                            curso={curso}
                        />

                    ))}

                </div>

            )}

        </section>
    );
}

export default Listagem;