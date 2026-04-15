import Link from "next/link";

export default function Footer() {
    // Obtenemos el año actual automáticamente para el Copyright
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    {/* Columna 1: Marca e Historia */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <span className="text-2xl font-bold text-white tracking-wider">
                                INGEOMEGA
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Más de 30 años transformando el desarrollo del país a través de soluciones integrales en ingeniería eléctrica, telecomunicaciones y obras civiles.
                        </p>
                        <div className="inline-block px-3 py-1 bg-blue-900/50 border border-blue-800 rounded-full text-xs text-blue-300 font-medium">
                            Desde 1988
                        </div>
                    </div>

                    {/* Columna 2: Enlaces Rápidos */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
                            Navegación
                        </h3>
                        <ul className="space-y-4">
                            {['Empresa', 'Servicios', 'Gestión Social', 'Vacantes', 'Contacto'].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`/${item.toLowerCase().replace(' ', '-')}`}
                                        className="text-sm hover:text-blue-400 transition-colors duration-200"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Columna 3: Contacto (Datos Reales) */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
                            Contacto
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start">
                                <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>Carrera 55B #72A-116.<br />Itagüí, Antioquia.</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>(604) 314 24 62</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href="mailto:info@ingeomega.com" className="hover:text-blue-400 transition-colors">info@ingeomega.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Columna 4: Legal e Información Judicial */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
                            Legal
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/privacidad" className="hover:text-blue-400 transition-colors">Política de Privacidad y Tratamiento de Datos</Link>
                            </li>
                            <li>
                                <Link href="/gestion" className="hover:text-blue-400 transition-colors">Política Integrada de Gestión</Link>
                            </li>
                            <li>
                                <Link href="/seguridad" className="hover:text-blue-400 transition-colors">Política de Gestión de Seguridad</Link>
                            </li>
                        </ul>
                        <div className="mt-6">
                            <span className="block text-xs text-gray-500 mb-1">Notificaciones judiciales:</span>
                            <a href="mailto:notificacionesjudiciales@ingeomega.com" className="text-xs text-blue-400 hover:text-blue-300 break-all">
                                notificacionesjudiciales@ingeomega.com
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* Barra de Copyright */}
            <div className="border-t border-gray-800 bg-gray-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500">
                        &copy; {currentYear} Ingeomega. Todos los derechos reservados.
                    </p>
                    <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                            Desarrollado con <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg> por Tiven
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}