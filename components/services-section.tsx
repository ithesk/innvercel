"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Server, Cpu, Network, Bot, Headphones, Settings, Code, Shield } from "lucide-react"

const services = [
  {
    icon: Server,
    title: "Infraestructura IT",
    description: "Diseño e implementación de infraestructuras tecnológicas robustas y escalables para empresas.",
  },
  {
    icon: Bot,
    title: "Automatización & IA",
    description: "Soluciones de automatización e inteligencia artificial para optimizar procesos empresariales.",
  },
  {
    icon: Network,
    title: "Cableado Estructurado",
    description: "Instalación profesional de sistemas de cableado para redes de datos y comunicaciones.",
  },
  {
    icon: Code,
    title: "Soluciones a Medida",
    description: "Desarrollo de soluciones tecnológicas personalizadas según las necesidades específicas de su empresa.",
  },
  {
    icon: Cpu,
    title: "Distribución de Hardware",
    description: "Suministro de equipos informáticos y hardware especializado para entornos empresariales.",
  },
  {
    icon: Headphones,
    title: "Soporte Técnico",
    description: "Servicio de soporte técnico y mantenimiento para garantizar la continuidad de sus operaciones.",
  },
  {
    icon: Shield,
    title: "Ciberseguridad",
    description: "Protección integral contra amenazas digitales y gestión de la seguridad de la información.",
  },
  {
    icon: Settings,
    title: "Consultoría Tecnológica",
    description: "Asesoramiento estratégico para la transformación digital y optimización de recursos tecnológicos.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="services" className="w-full py-24 md:py-32 bg-white dark:bg-[#030712]">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
            Lo que hacemos
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Nuestros Servicios
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-lg">
            Ofrecemos una amplia gama de servicios tecnológicos para ayudar a su empresa a crecer y mantenerse competitiva en la era digital.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div key={index} variants={itemVariants}>
                <div className="group relative h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-800 hover:shadow-lg hover:shadow-blue-500/5 dark:hover:shadow-blue-500/5">
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 transition-colors group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
