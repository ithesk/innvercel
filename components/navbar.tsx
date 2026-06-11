"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Inicio", href: "#" },
  { label: "Servicios", href: "#services" },
  { label: "Sobre Nosotros", href: "#about" },
  { label: "Portafolio", href: "#portfolio" },
  { label: "Partners", href: "#partners" },
  { label: "Contacto", href: "#contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-sm shadow-slate-200/50 dark:shadow-slate-900/50 py-3"
          : "bg-transparent py-5",
      )}
    >
      <div className="container flex items-center justify-between">
        <Link href="#" className="flex items-center gap-2.5">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logosinletras-l0O2tVk7hIqQzidCvvJdDsefRlLhSW.png"
            alt="Innovación Tecnológica SK Logo"
            width={36}
            height={36}
          />
          <span className="font-bold text-lg text-slate-900 dark:text-white">
            Innovación Tecnológica
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-800/50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isMounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white h-9 w-9"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="sr-only">Cambiar tema</span>
            </Button>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-full text-slate-600 dark:text-slate-400 h-9 w-9"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2.5 py-4 border-b border-slate-200 dark:border-slate-800">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logosinletras-l0O2tVk7hIqQzidCvvJdDsefRlLhSW.png"
                    alt="Innovación Tecnológica SK Logo"
                    width={28}
                    height={28}
                  />
                  <span className="font-bold text-sm">Innovación Tecnológica</span>
                </div>

                <nav className="flex flex-col gap-0.5 py-6">
                  {navItems.map((item, index) => (
                    <Link
                      key={index}
                      href={item.href}
                      className="flex items-center py-2.5 px-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto border-t border-slate-200 dark:border-slate-800 py-4">
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-500 text-white h-11">
                    <Link href="#contact">Contáctenos</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Button asChild className="hidden md:flex bg-blue-600 hover:bg-blue-500 text-white h-9 px-4 text-sm shadow-sm shadow-blue-500/20">
            <Link href="#contact">Contáctenos</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
