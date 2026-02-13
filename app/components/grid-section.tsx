import { Button } from "./ui/button";

export function GridSection() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32 border-x border-b border-gray-200">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Actualidad Institucional
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600">
                        Mantente informado sobre las últimas actividades, comunicados y eventos del Consejo Regional.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">


                    <article className="flex max-w-xl flex-col items-start justify-between bg-gray-50 p-8 border border-gray-100 h-full">
                        <div className="flex items-center gap-x-4 text-xs font-bold text-blue-600 uppercase tracking-widest">
                            Comunicado Oficial
                        </div>
                        <div className="group relative mt-4 w-full grow">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-gray-600 mb-6">
                                Proceso de Colegiatura 2026-I
                            </h3>
                            <p className="mt-5 text-sm leading-6 text-gray-600 mb-6">
                                Se convoca a los profesionales estadísticos a participar en el primer proceso de colegiatura ordinaria del año. <span className="font-bold text-black">Cierre de inscripciones: 30 de Marzo.</span>
                            </p>
                        </div>
                        <Button href="#" variant="secondary" className="mt-auto w-full sm:w-auto">
                            Ver Requisitos
                        </Button>
                    </article>


                    <article className="flex max-w-xl flex-col items-start justify-between bg-gray-50 p-8 border border-gray-100 h-full">
                        <div className="flex items-center gap-x-4 text-xs font-bold text-blue-600 uppercase tracking-widest">
                            Eventos / Capacitación
                        </div>
                        <div className="group relative mt-4 w-full grow">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-gray-600 mb-6">
                                Congreso Regional de Estadística
                            </h3>
                            <p className="mt-5 text-sm leading-6 text-gray-600 mb-6">
                                Únete a nosotros en el V Congreso Regional de Estadística y Ciencia de Datos en Huaraz. Contaremos con ponentes internacionales y talleres prácticos de <span className="font-bold text-black">Python, R y Power BI.</span>
                            </p>
                        </div>
                        <Button href="#" variant="secondary" className="mt-auto w-full sm:w-auto">
                            Más Información
                        </Button>
                    </article>

                </div>
            </div>
        </div>
    );
}
