import Link from "next/link";

// 1. Simulamos la llamada a la API de WordPress o a la Base de Datos
async function getLatestVacancies() {
    // Simulamos un retraso de red de 1 segundo
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Retornamos un arreglo con los datos extraídos de la web original
    return [
        {
            id: "vacante-1",
            title: "Coordinador (a) de Contrato",
            location: "Barrancabermeja - Santander",
            excerpt: "Se requiere Ingeniero Electricista o Electromecánico o Ingeniero en Distribución y Redes Eléctricas, para trabajar en el Proyecto Expansión y Reposición...",
            type: "Tiempo Completo"
        },
        {
            id: "vacante-2",
            title: "Ayudante Electricista",
            location: "Medellín - Antioquia",
            excerpt: "Se requiere Ayudante electricista para trabajar en proyecto de mantenimiento de redes de energía eléctrica. Deberá contar con experiencia de un (1) año...",
            type: "Tiempo Completo"
        },
        {
            id: "vacante-3",
            title: "Podador Líder Motorizado",
            location: "Rionegro - Antioquia",
            excerpt: "Se requiere Podador líder motorizado que certifique mínimo dos (2) años de experiencia en actividades relacionadas a manejo forestal, poda y tala...",
            type: "Tiempo Completo"
        }
    ];
}

// 2. Componente principal (Nota que es una función asíncrona)
export default async function Vacantes() {
    // Consumimos los datos
    const vacantes = await getLatestVacancies();

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Encabezado */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-extrabold text-blue-900 sm:text-4xl">
                            Únete a nuestro equipo
                        </h2>
                        <p className="mt-3 text-lg text-gray-600 max-w-2xl">
                            Construye tu futuro con nosotros. Conoce las últimas oportunidades laborales disponibles a nivel nacional.
                        </p>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <Link
                            href="/vacantes"
                            className="text-blue-600 hover:text-blue-800 font-semibold flex items-center transition-colors duration-200"
                        >
                            Ver todas las vacantes
                            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Grid de Vacantes Dinámico */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {vacantes.map((vacante) => (
                        <div
                            key={vacante.id}
                            className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
                        >
                            <div className="mb-4">
                                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full mb-3">
                                    {vacante.type}
                                </span>
                                <h3 className="text-xl font-bold text-gray-900 leading-tight">
                                    {vacante.title}
                                </h3>
                                <div className="flex items-center text-gray-500 text-sm mt-2">
                                    <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {vacante.location}
                                </div>
                            </div>

                            <p className="text-gray-600 text-sm flex-grow mb-6">
                                {vacante.excerpt}
                            </p>

                            <Link
                                href={`/vacantes/${vacante.id}`}
                                className="w-full text-center px-4 py-2 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium rounded-lg transition-colors duration-300"
                            >
                                Ver detalles
                            </Link>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}