import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import Link from "next/link";

export default function Colegiatura() {
    const requirements = [
        "Título Profesional de Estadístico (Original y Copia)",
        "Resolución de otorgamiento de título (Copia fedateada)",
        "DNI (Copia simple)",
        "02 Fotos tamaño pasaporte con fondo blanco",
        "Ficha de inscripción debidamente llenada",
        "Comprobante de pago por derecho de inscripción"
    ];

    const benefits = [
        {
            title: "Ejercicio Legal",
            desc: "Habilita el ejercicio legal de la profesión en todo el territorio nacional."
        },
        {
            title: "Capacitación",
            desc: "Acceso a cursos, talleres y congresos con tarifas preferenciales."
        },
        {
            title: "Bolsa de Trabajo",
            desc: "Acceso exclusivo a convocatorias laborales públicas y privadas."
        },
        {
            title: "Defensa Profesional",
            desc: "Respaldo institucional ante cualquier vulneración de tus derechos profesionales."
        }
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Page Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 border-x border-gray-200">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        {/* Breadcrumb */}
                        <nav className="flex items-center text-sm text-gray-500 mb-6">
                            <Link href="/" className="hover:text-gray-900 transition-colors">Inicio</Link>
                            <span className="mx-2 text-gray-300">/</span>
                            <span className="text-gray-900 font-medium">Colegiatura</span>
                        </nav>

                        <p className="text-base font-semibold leading-7 text-blue-600">Trámites y Servicios</p>
                        <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl font-heading">
                            Colegiatura
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            Únete a la orden profesional y forma parte de la comunidad de estadísticos que impulsan el desarrollo de la región.
                        </p>
                    </div>
                </div>
            </div>

            {/* Process Section */}
            <div className="bg-white py-24 sm:py-32 border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 border-x border-gray-200">
                    <div className="mx-auto max-w-2xl lg:mx-0 mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-heading">Proceso de Inscripción</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            Sigue estos sencillos pasos para formalizar tu incorporación al Colegio.
                        </p>
                    </div>

                    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-12 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                        {/* Step 1 */}
                        <div className="flex flex-col gap-6 relative group">
                            <span className="text-9xl font-bold text-transparent font-heading stroke-text opacity-20 select-none absolute -top-12 -left-6 z-0 group-hover:opacity-30 transition-opacity">01</span>
                            <h3 className="text-xl font-bold text-gray-900 font-heading z-10 relative mt-8">Prepara tus Documentos</h3>
                            <p className="text-base leading-7 text-gray-600 z-10 relative">
                                Reúne todos los requisitos necesarios. Asegúrate de que las copias sean legibles y estén completas.
                            </p>
                            <ul className="mt-4 space-y-3 z-10 relative">
                                {requirements.map((req, idx) => (
                                    <li key={idx} className="flex gap-3 text-sm text-gray-600">
                                        <svg className="h-5 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>
                                        {req}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col gap-6 relative group">
                            <span className="text-9xl font-bold text-transparent font-heading stroke-text opacity-20 select-none absolute -top-12 -left-6 z-0 group-hover:opacity-30 transition-opacity">02</span>
                            <h3 className="text-xl font-bold text-gray-900 font-heading z-10 relative mt-8">Realiza el Pago</h3>
                            <p className="text-base leading-7 text-gray-600 z-10 relative">
                                Efectúa el pago por derecho de inscripción en nuestras cuentas oficiales.
                            </p>
                            <div className="mt-4 p-6 bg-gray-50 rounded-none border-l-4 border-blue-600 z-10 relative">
                                <p className="font-semibold text-gray-900 mb-2">Banco de la Nación</p>
                                <p className="font-mono text-lg text-gray-600">00-000-000000</p>
                                <p className="text-xs text-gray-500 mt-2">CCI: 000-000-000000000000-00</p>
                                <p className="font-semibold text-gray-900 mt-4 mb-2">Monto de Inscripción</p>
                                <p className="font-mono text-lg text-blue-600">S/. 350.00</p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col gap-6 relative group">
                            <span className="text-9xl font-bold text-transparent font-heading stroke-text opacity-20 select-none absolute -top-12 -left-6 z-0 group-hover:opacity-30 transition-opacity">03</span>
                            <h3 className="text-xl font-bold text-gray-900 font-heading z-10 relative mt-8">Envía tu Solicitud</h3>
                            <p className="text-base leading-7 text-gray-600 z-10 relative">
                                Presenta tu carpeta completa en nuestra sede institucional o envíala digitalmente para su revisión.
                            </p>
                            <div className="mt-6 z-10 relative flex flex-col gap-4">
                                <button className="rounded-none bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all flex items-center justify-center gap-2">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                    Descargar Ficha de Inscripción
                                </button>
                                <button className="rounded-none bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                                    <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Enviar Documentos Legitales
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Benefits Section - Single partitioned grid */}
            <div className="bg-white border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 border-x border-gray-200">
                    <div className="mx-auto max-w-2xl lg:mx-0 mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-heading">Beneficios de la Colegiatura</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            Al formar parte del COESPE, accedes a una serie de ventajas diseñadas para tu crecimiento profesional.
                        </p>
                    </div>

                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <dl className="grid max-w-xl grid-cols-1 lg:max-w-none lg:grid-cols-2 border border-gray-200 bg-gray-200 gap-px">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex flex-col gap-4 p-10 bg-white hover:ring-1 hover:ring-blue-600 hover:z-10 transition-all duration-300 group">
                                    <dt className="text-lg font-bold leading-7 text-gray-900 font-heading group-hover:text-blue-600 transition-colors">
                                        {benefit.title}
                                    </dt>
                                    <dd className="text-base leading-7 text-gray-600">
                                        {benefit.desc}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
