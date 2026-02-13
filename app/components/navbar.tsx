"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FileCheck, Users, Briefcase } from "lucide-react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 border-x border-gray-200">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <Image
                src="/logo.png"
                alt="COESPE Ancash Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold text-gray-900 tracking-tight">COESPE</span>
              <span className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">Consejo Regional Ancash</span>
            </div>
          </Link>
          <div className="hidden lg:flex lg:gap-x-0 items-center">
            <Link href="/institucional" className="text-sm font-medium text-gray-700 border border-transparent hover:border-gray-200 px-4 py-2 transition-all">
              Institucional
            </Link>
            <Link href="/colegiatura" className="text-sm font-medium text-gray-700 border border-transparent hover:border-gray-200 px-4 py-2 transition-all">
              Colegiatura
            </Link>
            <Link href="#" className="text-sm font-medium text-gray-700 border border-transparent hover:border-gray-200 px-4 py-2 transition-all">
              Transparencia
            </Link>


            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-700 border border-transparent hover:border-gray-200 px-4 py-2 transition-all outline-none">
                Servicios
                <svg className="w-4 h-4 text-gray-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>


              <div className="absolute right-0 top-full w-[320px] bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-0 z-50 overflow-hidden">
                <div className="flex flex-col">
                  {[
                    {
                      title: "Validación de Certificados",
                      desc: "Verifica autenticidad de documentos",
                      icon: "FileCheck"
                    },
                    {
                      title: "Consulta de Habilidad",
                      desc: "Estado de miembros de la orden",
                      icon: "Users"
                    },
                    {
                      title: "Bolsa de Trabajo",
                      desc: "Oportunidades laborales exclusivas",
                      icon: "Briefcase"
                    }
                  ].map((item, index, array) => (
                    <Link
                      key={item.title}
                      href="#"
                      className={`
                            flex items-start gap-4 p-4 transition-all group/item
                            ${index !== array.length - 1 ? 'border-b border-gray-100' : ''}
                            hover:bg-gray-50
                        `}
                    >
                      <div className="mt-0.5 text-gray-400 group-hover/item:text-gray-600 transition-colors">
                        {item.icon === "FileCheck" && (
                          <FileCheck className="w-5 h-5" />
                        )}
                        {item.icon === "Users" && (
                          <Users className="w-5 h-5" />
                        )}
                        {item.icon === "Briefcase" && (
                          <Briefcase className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center">
            <button className="relative p-2.5 text-gray-500 bg-white border border-gray-200 hover:border-gray-900 hover:z-10 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <Link href="#" className="relative hidden md:flex items-center text-sm font-medium text-gray-700 bg-white border border-gray-200 -ml-px px-4 py-2.5 hover:border-blue-600 hover:text-blue-600 hover:z-10 transition-colors">
              Contacto
            </Link>
            <Link href="#" className="relative flex items-center text-sm font-medium text-white bg-blue-600 border border-blue-600 -ml-px px-5 py-2.5 hover:bg-blue-700 transition-colors">
              Consulta Habilidad
            </Link>
          </div>


          <button
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>


      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-200 shadow-lg overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-4">
              <Link href="/institucional" className="text-base font-medium text-gray-900 py-2 border-b border-gray-100">
                Institucional
              </Link>
              <Link href="#" className="text-base font-medium text-gray-900 py-2 border-b border-gray-100">
                Colegiatura
              </Link>
              <Link href="#" className="text-base font-medium text-gray-900 py-2 border-b border-gray-100">
                Transparencia
              </Link>
              <div className="py-2">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 block">Servicios</span>
                <Link href="#" className="block py-2 text-sm text-gray-700">Validación de Certificados</Link>
                <Link href="#" className="block py-2 text-sm text-gray-700">Consulta de Habilidad</Link>
                <Link href="#" className="block py-2 text-sm text-gray-700">Bolsa de Trabajo</Link>
              </div>
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
                <Link href="#" className="w-full text-center text-sm font-medium text-gray-700 bg-white border border-gray-200 px-4 py-2.5">
                  Contacto
                </Link>
                <Link href="#" className="w-full text-center text-sm font-medium text-white bg-blue-600 border border-blue-600 px-5 py-2.5">
                  Consulta Habilidad
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
