export default function Stats() {
    // Datos ilustrativos que luego podrás cambiar fácilmente
    const stats = [
        { id: 1, name: 'Años de Experiencia', value: '35+' },
        { id: 2, name: 'Proyectos Ejecutados', value: '500+' },
        { id: 3, name: 'Departamentos de Cobertura', value: '15+' },
        { id: 4, name: 'Empleos Generados', value: '1,000+' },
    ];

    return (
        <section className="bg-blue-900 py-16 sm:py-24 relative overflow-hidden">
            {/* Elemento decorativo de fondo opcional para darle textura */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-none">

                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            Cifras que respaldan nuestra solidez
                        </h2>
                        <p className="mt-4 text-lg leading-8 text-blue-200">
                            Décadas de compromiso con el desarrollo de la infraestructura en Colombia nos permiten mostrar resultados tangibles y medibles.
                        </p>
                    </div>

                    <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.id}
                                className="flex flex-col bg-white/5 p-8 hover:bg-white/10 transition-colors duration-300"
                            >
                                <dt className="text-sm font-medium leading-6 text-blue-200 mt-2 uppercase tracking-wider">
                                    {stat.name}
                                </dt>
                                <dd className="order-first text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                                    {stat.value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                </div>
            </div>
        </section>
    );
}