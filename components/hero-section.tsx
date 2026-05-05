"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Play, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24">
      {/* Full Width Background Image - Hero Principal */}
      <div className="relative w-full">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] lg:aspect-[2.5/1]">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/arte%20de%20fundo%20com%20logo%20novo-X96tMCDrf014f2Fbx1kH2bIf2118Ui.png"
            alt="Fora da Curva - Hub de Diálogos"
            fill
            className="object-contain object-center"
            priority
          />
          {/* Subtle gradient overlay only at bottom for smooth transition */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>
      </div>

      {/* Content Section Below Image */}
      <div className="relative bg-background py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                Para todas as gerações
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6 text-balance"
            >
              Onde o debate encontra a estratégia e o{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                sonho encontra a ousadia
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Duas gerações. Um único objetivo: tirar você do eixo comum.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 py-6 text-lg group"
                asChild
              >
                <a href="https://www.youtube.com/@ForadaCurva-HubdeDi%C3%A1logos" target="_blank" rel="noopener noreferrer">
                  <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                  Assistir Agora
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-muted font-semibold px-8 py-6 text-lg group"
                asChild
              >
                <Link href="/podcast">
                  Explorar o Projeto
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>

            {/* Taglines */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Ideias que inspiram
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                Conversas que transformam
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Futuros que construímos juntos
              </span>
            </motion.div>
          </div>
        </div>
      </div>


    </section>
  )
}
