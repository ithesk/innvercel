"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const projects = [
  {
    category: "infraestructura",
    title: "Modernización de Infraestructura IT",
    client: "Empresa de Logística",
    description: "Implementación de una infraestructura de red completa con servidores virtualizados y sistemas de respaldo.",
    image: "/Proxmoxve.png",
  },
  {
    category: "automatizacion",
    title: "Sistema de Automatización de Procesos",
    client: "Compañía Manufacturera",
    description: "Desarrollo e implementación de soluciones de automatización para optimizar la cadena de producción.",
    image: "/logohass.png",
  },
  {
    category: "redes",
    title: "Cableado Estructurado para Oficinas",
    client: "Firma de Abogados",
    description: "Instalación de sistema de cableado estructurado Cat6A para nueva sede corporativa de 3 pisos.",
    image: "/cableado.webp",
  },
  {
    category: "software",
    title: "Plataforma de Gestión Empresarial",
    client: "Cadena de Retail",
    description: "Desarrollo de software personalizado para la gestión integral de inventario y ventas.",
    image: "/software.jpeg",
  },
  {
    category: "infraestructura",
    title: "Centro de Datos Modular",
    client: "Institución Financiera",
    description: "Diseño e implementación de un centro de datos modular con sistemas redundantes de energía y refrigeración.",
    image: "/minidata.png.webp",
  },
  {
    category: "automatizacion",
    title: "Chatbot con IA para Atención al Cliente",
    client: "Empresa de Telecomunicaciones",
    description: "Desarrollo de un chatbot inteligente para mejorar la experiencia de atención al cliente.",
    image: "/ai.webp",
  },
]

export function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="portfolio" className="w-full py-24 md:py-32 bg-white dark:bg-[#030712]">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
            Nuestro trabajo
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Portafolio
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-lg">
            Conozca algunos de los proyectos que hemos realizado, demostrando nuestra experiencia y capacidad.
          </p>
        </motion.div>

        <div ref={ref}>
          <Tabs defaultValue="todos" className="w-full">
            <div className="flex justify-center mb-10">
              <TabsList className="bg-slate-100 dark:bg-slate-900">
                <TabsTrigger value="todos">Todos</TabsTrigger>
                <TabsTrigger value="infraestructura">Infraestructura</TabsTrigger>
                <TabsTrigger value="automatizacion">Automatización</TabsTrigger>
                <TabsTrigger value="redes">Redes</TabsTrigger>
                <TabsTrigger value="software">Software</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="todos" className="mt-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {projects.map((project, index) => (
                  <ProjectCard key={index} project={project} index={index} />
                ))}
              </motion.div>
            </TabsContent>

            {["infraestructura", "automatizacion", "redes", "software"].map((category) => (
              <TabsContent key={category} value={category} className="mt-0">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {projects
                    .filter((project) => project.category === category)
                    .map((project, index) => (
                      <ProjectCard key={index} project={project} index={index} />
                    ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="group h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-800 hover:shadow-lg hover:shadow-blue-500/5">
        <div className="relative overflow-hidden aspect-video bg-slate-100 dark:bg-slate-800">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            width={600}
            height={400}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
            <div className="p-4 w-full">
              <Button
                variant="outline"
                size="sm"
                className="text-white border-white/30 backdrop-blur-sm bg-white/10 hover:bg-white/20 hover:text-white"
              >
                Ver Detalles <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
            {project.client}
          </p>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
