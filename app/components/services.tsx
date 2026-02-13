import { FileCheck, Users, Briefcase } from "lucide-react";
import Link from "next/link";

export function ServicesGrid() {
    const services = [
        {
            title: "Validación de Certificados",
            description: "Verifica la autenticidad y validez de los certificados y constancias emitidos por COESPE Ancash.",
            icon: FileCheck,
            href: "#",
            action: "Validar Código",
        },
        {
            title: "Consulta de Habilidad",
            description: "Consulta el estado de habilitación de los miembros de la orden para el ejercicio profesional.",
            icon: Users,
            href: "#",
            action: "Buscar Colegiado",
        },
        {
            title: "Bolsa de Trabajo",
            description: "Accede a las últimas oportunidades laborales y convocatorias para estadísticos en la región.",
            icon: Briefcase,
            href: "#",
            action: "Ver Ofertas",
        },
    ];

    return (
        <div className="bg-gray-50 border-b border-gray-200">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 border-x border-gray-200">
                <div className="mx-auto max-w-2xl lg:mx-0 mb-12">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">Servicios Digitales</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Herramientas para el Colegiado y el Público
                    </p>
                </div>

                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:ring-blue-600 transition-all"
                        >
                            <div>
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                                    <service.icon className="h-6 w-6 text-white" aria-hidden="true" />
                                </div>
                                <h3 className="mt-4 text-base font-semibold leading-7 text-gray-900">
                                    {service.title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-600">
                                    {service.description}
                                </p>
                            </div>
                            <div className="mt-6">
                                <Link href={service.href} className="text-sm font-semibold leading-6 text-blue-600 hover:text-blue-500 flex items-center gap-1 group">
                                    {service.action} <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
