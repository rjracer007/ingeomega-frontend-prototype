import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center">
            {/* Imagen de fondo con Overlay (Filtro oscuro) */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    // Usamos una imagen de Unsplash de alta calidad sobre infraestructura como placeholder
                    backgroundImage: "url('/assets/foto-principal-ingenieria.webp')",
                }}
            >
                {/* Este div crea una capa azul oscura semitransparente para que el texto blanco sea legible */}
                <div className="absolute inset-0 bg-blue-950/70 mix-blend-multiply"></div>
            </div>

            {/* Contenido Principal */}
            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6 shadow-sm">
                    Excelencia en <span className="text-blue-400">Infraestructura y Energía</span>
                </h1>

                <p className="mt-4 text-xl sm:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto font-light">
                    Más de 30 años transformando el desarrollo del país a través de soluciones integrales en ingeniería eléctrica, telecomunicaciones y obras civiles.
                </p>

                {/* Botones de Acción (CTAs) */}
                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                    <Link
                        href="/servicios"
                        className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Explorar Servicios
                    </Link>
                    <Link
                        href="/vacantes"
                        className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
                    >
                        Trabaja con Nosotros
                    </Link>
                </div>
            </div>
        </div>
    );
}