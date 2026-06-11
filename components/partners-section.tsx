"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function PartnersSection() {
  const partners = [
    { name: "LENOVO", logo: "/lenovo-2.svg" },
    { name: "VEEAM", logo: "/VVAR.png" },
    { name: "Fortinet", logo: "/Fortinet.svg" },
    { name: "Ubuntu", logo: "/ubuntu.jpeg" },
    { name: "Cisco", logo: "/cisco.png" },
    { name: "Home Assistant", logo: "/logohass.png" },
    { name: "Proxmox", logo: "/proxmox.png" },
  ]

  const duplicatedPartners = [...partners, ...partners]

  return (
    <section id="partners" className="w-full py-24 md:py-32 bg-slate-50 dark:bg-slate-950/50 overflow-hidden relative">
      <div className="container px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
            Alianzas estratégicas
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Nuestros Partners
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
            Trabajamos con líderes tecnológicos para ofrecer las mejores soluciones a nuestros clientes.
          </p>
        </div>

        <div className="relative w-full max-w-6xl mx-auto">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-20 bg-gradient-to-r from-slate-50 dark:from-slate-950/50 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-20 bg-gradient-to-l from-slate-50 dark:from-slate-950/50 to-transparent pointer-events-none" />

          <div className="flex w-full overflow-hidden">
            <motion.div
              className="flex gap-16 md:gap-24 items-center whitespace-nowrap"
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 35,
                  ease: "linear",
                },
              }}
            >
              {duplicatedPartners.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="flex-shrink-0 group"
                >
                  <div className="p-6 rounded-xl grayscale opacity-40 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={160}
                      height={60}
                      className="h-10 md:h-12 w-auto object-contain"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
