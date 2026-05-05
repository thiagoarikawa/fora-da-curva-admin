"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CalendarDays, Sparkles, Youtube, Instagram, Mail } from "lucide-react"

const quotes = [
  "A verdadeira inovação acontece quando questionamos o óbvio.",
  "Duas gerações, um objetivo: tirar você do eixo comum.",
  "O futuro não é algo que esperamos, é algo que construímos.",
]

const socialLinks = [
  { icon: Youtube, href: "https://www.youtube.com/@ForadaCurva-HubdeDi%C3%A1logos", label: "YouTube", description: "Inscreva-se no canal" },
  { icon: Instagram, href: "https://www.instagram.com/foradacurvahubdedialogos/", label: "Instagram", description: "Siga para novidades" },
  { icon: Mail, href: "mailto:foradacurvahubdedialogos@gmail.com", label: "E-mail", description: "Entre em contato" },
]

export default function PodcastPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Em Breve
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Podcast
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Prepare-se para conversas que desafiam o comum. Cada episódio será uma jornada 
              por ideias que transformam perspectivas e inspiram ação.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Card de Estreia */}
      <section className="px-6 pb-16">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5 border border-primary/20">
              {/* Imagem de Capa */}
              <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/arte%20de%20fundo%20com%20logo%20novo-X96tMCDrf014f2Fbx1kH2bIf2118Ui.png"
                  alt="Fora da Curva - Hub de Diálogos - Estreia"
                  fill
                  className="object-contain object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              </div>
              
              {/* Conteúdo do Card */}
              <div className="relative p-8 md:p-12 text-center -mt-16 md:-mt-24">
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-card border border-border shadow-lg mb-6"
                >
                  <CalendarDays className="w-6 h-6 text-secondary" />
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Estreia</p>
                    <p className="text-2xl md:text-3xl font-bold text-foreground">07 de Maio de 2026</p>
                  </div>
                </motion.div>
                
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  O Início de Uma Nova Jornada
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                  Duas gerações, perspectivas distintas, um único propósito: tirar você do eixo comum 
                  através de diálogos profundos e transformadores. Fique atento!
                </p>

                {/* Redes Sociais */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <social.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-foreground text-sm">{social.label}</p>
                        <p className="text-xs text-muted-foreground">{social.description}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="px-6 pb-24 bg-card">
        <div className="container mx-auto py-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12"
          >
            Frases que Marcam
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quotes.map((quote, index) => (
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-background border border-border"
              >
                <p className="text-lg text-foreground italic leading-relaxed">
                  {'"'}{quote}{'"'}
                </p>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Quer saber mais sobre o projeto?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Conheça os hosts por trás das conversas ou entre em contato conosco.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8"
                asChild
              >
                <Link href="/hosts">
                  Conheça os Hosts
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-muted font-semibold px-8"
                asChild
              >
                <Link href="/contato">
                  Entre em Contato
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
