import { Button } from "./ui/button";

export function Hero() {
    return (
        <div className="relative isolate overflow-hidden bg-white">
            <div className="mx-auto max-w-7xl px-6 pb-16 pt-10 sm:pb-32 lg:flex lg:items-center lg:px-8 lg:py-20 border-x border-b border-gray-200">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:shrink-0 lg:pt-8">
                    <div className="mt-24 sm:mt-32 lg:mt-16">
                        <div className="inline-flex space-x-6">
                            <span className="text-sm font-bold tracking-wide uppercase text-blue-600">
                                CONSEJO REGIONAL ANCASH
                            </span>
                        </div>
                    </div>
                    <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                        Impulsando el desarrollo <span className="text-blue-600">estadístico</span> en la región.
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        El Colegio de Estadísticos del Perú - Consejo Regional Ancash vela por el ejercicio ético y científico de la profesión estadística, promoviendo la investigación y el análisis de datos para la toma de decisiones.
                    </p>
                    <div className="mt-10 flex items-center gap-x-6">
                        <Button href="#" variant="primary">
                            Inscríbete hoy
                        </Button>
                        <Button href="#" variant="secondary">
                            Ver Próximos Eventos
                        </Button>
                    </div>
                </div>


                <div className="mx-auto mt-16 flex justify-center max-w-2xl sm:mt-24 lg:ml-10 lg:mt-0 lg:mr-0 lg:max-w-none lg:flex-none xl:ml-32">
                    <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
                        <div className="relative w-full lg:w-[500px] h-[450px] border border-gray-200 rounded-xl bg-white shadow-sm flex items-center justify-center overflow-hidden">

                            <div className="absolute top-1/2 left-4 -translate-y-1/2 -rotate-180 [writing-mode:vertical-rl] text-[10px] font-mono text-gray-300 leading-relaxed uppercase tracking-widest flex gap-2">
                                <span>COESPE //</span>
                                <span>ANALISIS DE DATOS</span>
                                <span>REGION ANCASH</span>
                            </div>

                            <div className="relative z-10 flex flex-col gap-6 mt-0">


                                <div className="flex justify-between px-1 text-[10px] font-mono text-gray-400 tracking-widest mb-1 w-64 mx-auto">
                                    <span>INPUT</span>
                                    <span>OUTPUT</span>
                                </div>


                                <div className="w-72 h-16 border border-gray-300 bg-gray-50 flex items-center justify-center text-xs font-mono text-gray-600 shadow-sm rounded-sm mx-auto">
                                    RECOLECCIÓN Y MUESTREO
                                </div>


                                <div className="h-5 w-full flex justify-center relative">
                                    <div className="h-full w-px bg-gray-200"></div>
                                </div>


                                <div className="flex gap-4 w-72 mx-auto">
                                    <div className="flex-1 h-24 border border-gray-300 bg-white flex flex-col items-center justify-center text-[10px] font-mono text-gray-600 shadow-sm rounded-sm text-center p-3">
                                        ANÁLISIS<br />DESCRIPTIVO
                                    </div>
                                    <div className="flex-1 h-24 border border-gray-300 bg-white flex flex-col items-center justify-center text-[10px] font-mono text-gray-600 shadow-sm rounded-sm text-center p-3">
                                        INFERENCIA<br />Y MODELADO
                                    </div>
                                </div>


                                <div className="h-5 w-full flex justify-center relative">
                                    <div className="h-full w-px bg-gray-200"></div>
                                </div>


                                <div className="w-72 h-16 border border-gray-300 bg-gray-50 flex items-center justify-center text-xs font-mono text-gray-600 shadow-sm rounded-sm text-center mx-auto">
                                    INFORMACIÓN PARA<br />DECISIONES
                                </div>
                            </div>


                            <div className="absolute inset-0 z-0 opacity-[0.03]"
                                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
