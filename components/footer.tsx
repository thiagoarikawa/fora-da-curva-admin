"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Youtube, Instagram, Mail } from "lucide-react"

const socialLinks = [
  { icon: Youtube, href: "https://www.youtube.com/@ForadaCurva-HubdeDi%C3%A1logos", label: "YouTube" },
  { icon: Instagram, href: "https://www.instagram.com/foradacurvahubdedialogos/", label: "Instagram" },
  { icon: Mail, href: "mailto:foradacurvahubdedialogos@gmail.com", label: "E-mail" },
]

const footerLinks = {
  projeto: [
    { label: "Sobre", href: "/podcast" },
    { label: "Episódios", href: "/podcast" },
    { label: "Hosts", href: "/hosts" },
  ],
  categorias: [
    { label: "Ideias", href: "/podcast" },
    { label: "Tecnologia", href: "/podcast" },
    { label: "Cultura", href: "/podcast" },
  ],
  contato: [
    { label: "Parcerias", href: "/contato" },
    { label: "Imprensa", href: "/contato" },
    { label: "Fale Conosco", href: "/contato" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20novo%20solto%20em%20alta-EpTdnJyDSEFLeM0Zwe28XycQ5XtRTs.jpg"
                alt="Fora da Curva Logo"
                width={56}
                height={56}
                className="rounded-lg"
              />
              <div>
                <span className="text-xl font-bold text-foreground">Fora da Curva</span>
                <span className="block text-sm text-muted-foreground">Hub de Diálogos</span>
              </div>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
              Onde o debate encontra a estratégia e o sonho encontra a ousadia. 
              Para todas as gerações.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Projeto</h4>
            <ul className="space-y-3">
              {footerLinks.projeto.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Categorias</h4>
            <ul className="space-y-3">
              {footerLinks.categorias.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contato</h4>
            <ul className="space-y-3">
              {footerLinks.contato.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Fora da Curva. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">
              Privacidade
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Termos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
