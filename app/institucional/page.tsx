import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import Image from "next/image";
import Link from "next/link";

export default function Institucional() {
  const boardMembers = [
    {
      name: "Juan Pérez",
      role: "Decano Regional",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      name: "María Gómez",
      role: "Vicedecana",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      name: "Carlos Rodríguez",
      role: "Director Secretario",
      imageUrl: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      name: "Ana López",
      role: "Directora de Economía",
      imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
  ];

  const values = [
    {
      title: "Ética Profesional",
      description: "Actuamos con integridad y honestidad en el ejercicio de la estadística, garantizando la confianza pública.",
      icon: (
        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Rigor Científico",
      description: "Buscamos la excelencia técnica y metodológica en cada análisis, promoviendo estándares de calidad.",
      icon: (
        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: "Compromiso Social",
      description: "Ponemos la estadística al servicio de la comunidad para resolver problemas y mejorar la calidad de vida.",
      icon: (
        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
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
              <span className="text-gray-900 font-medium">Institucional</span>
            </nav>

            <p className="text-base font-semibold leading-7 text-blue-600">Consejo Regional Ancash</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl font-heading">
              Nosotros
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Liderando el desarrollo estadístico en la región Ancash con ética, rigor científico y compromiso social.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 border-b border-gray-200 border-x border-gray-200">
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-2">

          {/* Mission */}
          <div className="flex flex-col gap-6 relative pl-8 border-l-2 border-blue-600">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl font-heading">Nuestra Misión</h2>
            <p className="text-base leading-7 text-gray-600">
              Promover el desarrollo científico, tecnológico y profesional de la estadística en la región Ancash, velando por el ejercicio ético de la profesión y contribuyendo con información veraz y oportuna para la toma de decisiones en el sector público y privado.
            </p>
          </div>

          {/* Vision */}
          <div className="flex flex-col gap-6 relative pl-8 border-l-2 border-gray-900">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl font-heading">Nuestra Visión</h2>
            <p className="text-base leading-7 text-gray-600">
              Ser reconocida como una institución líder y referente en la gestión del conocimiento estadístico en el Perú, impulsando la investigación, la innovación y la cultura de datos para el desarrollo sostenible de la región y el país.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section - Refined Layout */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 border-x border-gray-200">
          <div className="mx-auto max-w-2xl lg:mx-0 mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-heading">Nuestros Valores</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Principios fundamentales que guían nuestro accionar institucional y profesional.
            </p>
          </div>

          {/* Segmented Grid Layout for Values - Minimalist & Square */}
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 lg:max-w-none lg:grid-cols-3 border border-gray-200 bg-gray-200 gap-px">
              {values.map((value) => (
                <div key={value.title} className="flex flex-col gap-6 p-10 bg-white hover:ring-1 hover:ring-blue-600 hover:z-10 transition-all duration-300 group">
                  <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-gray-900 font-heading">
                    <div className="h-10 w-10 flex items-center justify-center">
                      {/* Conditional Icons based on title to ensure correct mapping if order changes, otherwise just mapped by index logic in map but here we use the specific icon from data */}
                      <div className="text-gray-900 group-hover:text-blue-600 transition-colors">
                        {value.title === "Ética Profesional" && (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          </svg>
                        )}
                        {value.title === "Rigor Científico" && (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                          </svg>
                        )}
                        {value.title === "Compromiso Social" && (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        )}
                      </div>
                    </div>
                    {value.title}
                  </dt>
                  <dd className="flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{value.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* History Timeline Section */}
      <div className="bg-white py-24 sm:py-32 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 border-x border-gray-200">
          <div className="mx-auto max-w-2xl lg:mx-0 mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-heading">Nuestra Historia</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Hitos importantes en la consolidación del ejercicio profesional de la estadística en el Perú.
            </p>
          </div>

          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 overflow-hidden lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {[
              { year: "2006", title: "Iniciativa Legislativa", desc: "La Congresista Dra. Fabiola Salazar Leguía presenta el Proyecto de Ley N° 600/2006.CR." },
              { year: "2007", title: "Ley de Creación", desc: "Se promulga la Ley N° 29093 el 28 de septiembre, creando el Colegio de Estadísticos del Perú (COESPE)." },
              { year: "2008", title: "Primera Colegiación", desc: "Se realiza la primera colegiación nacional y asume la primera Past Decana, Dra. Jeannette Gonzales." },
              { year: "Actualidad", title: "Consolidación Regional", desc: "El Consejo Regional Ancash trabaja activamente en la defensa y promoción de la profesión." }
            ].map((item) => (
              <div key={item.year} className="relative pl-8 border-l border-gray-200 hover:border-blue-600 transition-colors group">
                <div className="absolute top-0 left-0 -translate-x-[5px] h-2.5 w-2.5 rounded-full bg-gray-300 group-hover:bg-blue-600 transition-colors ring-4 ring-white"></div>
                <time className="block text-sm font-mono font-bold text-blue-600 mb-2">{item.year}</time>
                <h3 className="text-lg font-bold text-gray-900 font-heading mb-2">{item.title}</h3>
                <p className="text-sm leading-6 text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Board of Directors Section */}
      <div className="bg-white py-24 sm:py-32 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 border-x border-gray-200 h-full">
          <div className="mx-auto max-w-2xl lg:mx-0 mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-heading">Consejo Directivo</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Conoce a los profesionales que lideran nuestra institución en el periodo actual.
            </p>
          </div>
          <ul role="list" className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {boardMembers.map((person) => (
              <li key={person.name}>
                <div className="flex flex-col items-center text-center gap-y-4 group">
                  <div className="relative h-40 w-40 rounded-full overflow-hidden border border-gray-200 grayscale group-hover:grayscale-0 transition-all duration-300">
                    <Image
                      className="object-cover"
                      src={person.imageUrl}
                      alt={person.name}
                      fill
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold leading-7 tracking-tight text-gray-900">{person.name}</h3>
                    <p className="text-sm font-semibold leading-6 text-blue-600 uppercase tracking-widest text-[10px]">{person.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Footer />
    </main>
  );
}
