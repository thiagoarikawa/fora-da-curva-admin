"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { CalendarDays, Sparkles } from "lucide-react"

export function EpisodesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Em Breve
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Episódios
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Prepare-se para conversas que vão transformar perspectivas
          </p>
        </motion.div>

        {/* Card de Estreia */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-card border border-border shadow-lg mb-6"
              >
                <CalendarDays className="w-6 h-6 text-secondary" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Estreia</p>
                  <p className="text-2xl md:text-3xl font-bold text-foreground">07 de Maio de 2026</p>
                </div>
              </motion.div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                O Início de Uma Nova Jornada
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Duas gerações, perspectivas distintas, um único propósito: tirar você do eixo comum 
                através de diálogos profundos e transformadores. Fique atento!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
