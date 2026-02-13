import Link from "next/link";
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-gray-200" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <span className="text-2xl font-bold tracking-tight text-gray-900">
                            COESPE <span className="text-blue-600">Ancash</span>
                        </span>
                        <p className="text-sm leading-6 text-gray-600">
                            Promoviendo la excelencia estadística y el desarrollo profesional en la región Ancash.
                        </p>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-gray-500">
                                <span className="sr-only">Facebook</span>
                                <Facebook className="h-6 w-6" aria-hidden="true" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gray-500">
                                <span className="sr-only">Twitter</span>
                                <Twitter className="h-6 w-6" aria-hidden="true" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gray-500">
                                <span className="sr-only">LinkedIn</span>
                                <Linkedin className="h-6 w-6" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-gray-900">Institucional</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <Link href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                            Nosotros
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                            Consejo Directivo
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                            Normatividad
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-gray-900">Servicios</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <Link href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                            Consulta de Habilidad
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                            Colegiatura
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                            Mesa de Partes
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-gray-900">Contacto</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li className="flex gap-2 text-sm leading-6 text-gray-600">
                                        <MapPin className="h-5 w-5 shrink-0 text-gray-400" />
                                        <span>Av. Luzuriaga N° 123, Huaraz, Ancash</span>
                                    </li>
                                    <li className="flex gap-2 text-sm leading-6 text-gray-600">
                                        <Phone className="h-5 w-5 shrink-0 text-gray-400" />
                                        <span>(043) 42-1234</span>
                                    </li>
                                    <li className="flex gap-2 text-sm leading-6 text-gray-600">
                                        <Mail className="h-5 w-5 shrink-0 text-gray-400" />
                                        <span>contacto@coespeancash.org.pe</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-900/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-500">
                        &copy; {new Date().getFullYear()} Colegio de Estadísticos del Perú - Consejo Regional Ancash. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
