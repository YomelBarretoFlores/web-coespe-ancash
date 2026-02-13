"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const items = [
    {
        id: "estadistica",
        label: "{estadística}",
        title: "estadística",
        description: "Promovemos el desarrollo científico y tecnológico de la estadística, velando por el prestigio y la defensa de la profesión.",
        metrics: [
            { value: "+500", label: "Colegiados Activos" },
            { value: "15", label: "Años de Trayectoria" },
            { value: "+10", label: "Convenios Interinstitucionales" },
        ],
    },
    {
        id: "investigacion",
        label: "{investigación}",
        title: "investigación",
        description: "Fomentamos la investigación rigurosa como pilar para el desarrollo regional, aportando evidencia sólida para la toma de decisiones.",
        metrics: [
            { value: "+20", label: "Proyectos de Investigación" },
            { value: "5", label: "Grupos de Trabajo" },
            { value: "100%", label: "Compromiso Científico" },
        ],
    },
    {
        id: "ciencia",
        label: "{ciencia}",
        title: "ciencia",
        description: "Impulsamos la ciencia de datos y metodologías modernas para transformar la información en conocimiento accionable.",
        metrics: [
            { value: "+50", label: "Capacitaciones Anuales" },
            { value: "3", label: "Laboratorios de Datos" },
            { value: "High", label: "Impacto Tecnológico" },
        ],
    },
    {
        id: "etica",
        label: "{ética}",
        title: "ética",
        description: "Garantizamos el ejercicio ético de la profesión, asegurando transparencia y confianza en cada proceso estadístico.",
        metrics: [
            { value: "100%", label: "Transparencia" },
            { value: "0", label: "Tolerancia a la Corrupción" },
            { value: "ISO", label: "Estándares de Calidad" },
        ],
    },
];

export function ImpactSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % items.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, activeIndex]);

    const activeItem = items[activeIndex];

    return (
        <section className="bg-white border-b border-gray-200">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-32 border-x border-gray-200">



                <div
                    className="flex flex-nowrap overflow-x-auto gap-8 mb-16 pb-4 select-none scrollbar-hide -mx-6 px-6 sm:mx-0 sm:px-0 sm:flex-wrap"
                    onMouseEnter={() => setIsAutoPlaying(false)}
                    onMouseLeave={() => setIsAutoPlaying(true)}
                >
                    {items.map((item, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveIndex(index)}
                                className={`relative text-lg font-medium transition-colors duration-300 pb-2 whitespace-nowrap flex-shrink-0 ${isActive ? "text-black" : "text-gray-300 hover:text-gray-500"
                                    }`}
                            >
                                {item.label}
                                {isActive && (
                                    <motion.div
                                        layoutId="tab-indicator"
                                        className="absolute bottom-0 left-0 w-full h-[2px] bg-black origin-left"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 4, ease: "linear" }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Headline */}
                <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6 max-w-4xl">
                    Fortaleciendo la profesión en{" "}
                    <span className="block mt-2 text-gray-400">
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={activeItem.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="text-black inline-block"
                            >
                                {`{${activeItem.title}}`}
                            </motion.span>
                        </AnimatePresence>
                    </span>
                </h2>

                <div className="mt-12">
                    <div className="border border-gray-200">
                        <div className="p-6 md:p-10 border-b border-gray-200 bg-gray-50/50">
                            <p className="text-lg leading-8 text-gray-600">
                                <span className="font-bold text-gray-900 mr-2">Nuestra Misión:</span>
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={activeItem.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {activeItem.description}
                                    </motion.span>
                                </AnimatePresence>
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                            <AnimatePresence mode="wait">
                                {activeItem.metrics.map((metric, idx) => (
                                    <motion.div
                                        key={`${activeItem.id}-${idx}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                                        className="p-6 md:p-10 bg-white"
                                    >
                                        <div className="flex flex-col h-full justify-between">
                                            <span
                                                className="text-5xl lg:text-6xl font-light text-gray-900 mb-4 outlined-text"
                                                style={{
                                                    fontVariantNumeric: "tabular-nums",
                                                    WebkitTextStroke: "1px black",
                                                    color: "transparent"
                                                }}
                                            >
                                                {metric.value}
                                            </span>
                                            <span className="text-base font-medium text-gray-900">
                                                {metric.label}
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                    </div>
                </div>

            </div>


            <style jsx global>{`
        .outlined-text {
            -webkit-text-stroke: 1px black;
            color: transparent;
        }
      `}</style>
        </section>
    );
}
