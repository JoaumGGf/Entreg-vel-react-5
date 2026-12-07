import { Link } from "react-router-dom";

function Home() {

    return (
        <>

            <section className="bg-gradient-to-r from-slate-900
                                to-indigo-900 text-white
                                py-24 px-6 text-center">

                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Aprenda tecnologia
                </h1>

                <p className="text-lg text-gray-300
                              max-w-2xl mx-auto mb-8">

                    Desenvolva suas habilidades em programação
                    e prepare-se para o mercado de tecnologia.

                </p>

                <Link
                    to="/cursos"
                    className="inline-block bg-indigo-600
                               hover:bg-indigo-500 text-white
                               px-8 py-4 rounded-lg font-bold"
                >
                    Explorar cursos
                </Link>

            </section>

            <section className="max-w-6xl mx-auto p-8">

                <h2 className="text-3xl font-bold
                               text-center mb-8">

                    Por que estudar conosco?

                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="bg-white p-6 rounded-xl shadow">

                        <span className="text-4xl">📚</span>

                        <h3 className="text-xl font-bold my-3">
                            Conteúdo organizado
                        </h3>

                        <p className="text-gray-600">
                            Cursos divididos por tecnologias e níveis.
                        </p>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">

                        <span className="text-4xl">💻</span>

                        <h3 className="text-xl font-bold my-3">
                            Aprendizado prático
                        </h3>

                        <p className="text-gray-600">
                            Desenvolva habilidades de programação.
                        </p>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">

                        <span className="text-4xl">🚀</span>

                        <h3 className="text-xl font-bold my-3">
                            Evolução profissional
                        </h3>

                        <p className="text-gray-600">
                            Prepare-se para novos desafios na tecnologia.
                        </p>

                    </div>

                </div>

            </section>

        </>
    );
}

export default Home;