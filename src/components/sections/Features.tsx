import { motion } from "framer-motion";

export function Features() {
    const areas = [
        {
            id: "01",
            title: "Derecho Corporativo",
            desc: "Constitución de sociedades, contratos y gobierno corporativo para empresas nacionales y extranjeras."
        },
        {
            id: "02",
            title: "Derecho Migratorio",
            desc: "Regularización de estancia, residencias y permisos de trabajo para expatriados e inversionistas."
        },
        {
            id: "03",
            title: "Inversión Extranjera",
            desc: "Asesoría integral para el aterrizaje seguro de capitales en territorio mexicano."
        }
    ];

    return (
        <section id="features" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="max-w-2xl">
                        <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                            Nuestra Especialización
                        </p>
                        <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
                            Áreas de <span className="text-[#D4AF37] italic">Práctica</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative p-12 bg-[#0F1216] hover:bg-[#15191E] transition-all duration-700"
                        >
                            <span className="font-mono text-[10px] text-[#D4AF37] mb-8 block opacity-50">SERVICIO {area.id}</span>

                            <h3 className="text-3xl font-display text-white mb-6 group-hover:text-[#D4AF37] transition-colors">
                                {area.title}
                            </h3>

                            <div className="space-y-4 mb-8">
                                <p className="text-zinc-400 font-sans font-light text-base leading-relaxed">
                                    {area.desc}
                                </p>
                                <div className="pt-4">
                                    <p className="text-white font-sans font-medium text-sm flex items-center gap-2">
                                        <span className="w-1.5 h-[1px] bg-[#D4AF37]"></span>
                                        Solución Integral
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}