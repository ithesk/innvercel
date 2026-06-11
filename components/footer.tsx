import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-white border-t border-slate-800">
      <div className="container px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="#" className="flex items-center gap-2.5">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logosinletras-l0O2tVk7hIqQzidCvvJdDsefRlLhSW.png"
                alt="Innovación Tecnológica SK Logo"
                width={36}
                height={36}
              />
              <span className="font-bold text-lg">Innovación Tecnológica</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Soluciones tecnológicas integrales para empresas. Impulsando la transformación digital en República Dominicana.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map((social) => (
                <Link
                  key={social.label}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                  <span className="sr-only">{social.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Inicio", href: "#" },
                { label: "Servicios", href: "#services" },
                { label: "Sobre Nosotros", href: "#about" },
                { label: "Portafolio", href: "#portfolio" },
                { label: "Partners", href: "#partners" },
                { label: "Contacto", href: "#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Servicios
            </h3>
            <ul className="space-y-2.5">
              {[
                "Infraestructura IT",
                "Automatización & IA",
                "Cableado Estructurado",
                "Soluciones a Medida",
                "Distribución de Hardware",
                "Soporte Técnico",
              ].map((item) => (
                <li key={item}>
                  <Link href="#services" className="text-sm text-slate-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Boletín Informativo
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Suscríbase para recibir noticias y actualizaciones.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Su email"
                className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 h-10 text-sm"
              />
              <Button className="bg-blue-600 hover:bg-blue-500 text-white h-10 px-4 text-sm shrink-0">
                Suscribirse
              </Button>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">Santo Domingo, República Dominicana</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">+1 (809) 274-2666</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">info@innovaciontecnologica.com.do</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Innovación Tecnológica SK. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
