"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { CheckCircle } from "lucide-react"

const stats = [
  { value: "12+", label: "Años de experiencia" },
  { value: "200+", label: "Clientes satisfechos" },
  { value: "500+", label: "Proyectos completados" },
  { value: "24/7", label: "Soporte técnico" },
]

const highlights = [
  "Más de 12 años de experiencia en el sector tecnológico",
  "Equipo de profesionales certificados en tecnologías de vanguardia",
  "Soluciones personalizadas adaptadas a las necesidades específicas de cada cliente",
  "Compromiso con la excelencia y la satisfacción del cliente",
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section id="about" className="w-full py-24 md:py-32 bg-slate-50 dark:bg-slate-950/50">
      <div className="container px-4">
        {/* Stats row */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800"
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/imagenit.webp"
                alt="Oficina de Innovación Tecnológica"
                width={800}
                height={600}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-500/20 rounded-2xl blur-2xl" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-indigo-500/15 rounded-2xl blur-2xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
              Quiénes somos
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Sobre <span className="text-gradient">Innovación Tecnológica</span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              Innovación Tecnológica SK es una empresa líder en soluciones tecnológicas integrales para el sector empresarial en República Dominicana. Desde nuestra fundación, nos hemos dedicado a proporcionar servicios de alta calidad que impulsan la transformación digital de nuestros clientes.
            </p>

            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Contamos con un equipo de profesionales altamente capacitados y certificados en las tecnologías más avanzadas del mercado, lo que nos permite ofrecer soluciones innovadoras y eficientes para cualquier desafío tecnológico.
            </p>

            <div className="space-y-3">
              {highlights.map((text, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center">
                    <CheckCircle className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
