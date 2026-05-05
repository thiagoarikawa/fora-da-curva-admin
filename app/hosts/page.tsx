"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Quote } from "lucide-react"

const hosts = [
  {
    name: "Chicão",
    role: "O Jovem Ousado de 76 Anos",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Chic%C3%A3o-wnUEK8qwMSZAPL8BWd1bnCLlfqVRgV.jpg",
    bio: [
      "Com 76 anos de vida intensa, Chicão prova que a idade é apenas um número quando se trata de ousadia e visão de futuro.",
      "Empreendedor serial, pensador incansável e eternamente curioso. Suas décadas de experiência não o tornaram conservador — pelo contrário, o tornaram ainda mais audacioso.",
      "No Fora da Curva, ele traz a perspectiva de quem já viu ciclos completos de transformação e sabe que o maior risco é não arriscar.",
    ],
    quote: "A experiência não serve para te frear, serve para te dar coragem de ir mais longe.",
    color: "from-primary/30 to-primary/5",
  },
  {
    name: "Thiago Arikawa",
    role: "O Antagonista Estrategista",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Thiago-C6KqEqChyvLR47IMGt4dxMXQRP3OaL.jpg",
    bio: [
      "Estrategista por natureza e questionador por vocação. Thiago não aceita respostas fáceis e não se contenta com o óbvio.",
      "Com uma mente analítica afiada e uma capacidade única de conectar pontos aparentemente desconexos, ele representa a nova geração de pensadores.",
      "No podcast, seu papel é provocar, desafiar e extrair o máximo de profundidade de cada conversa.",
    ],
    quote: "O papel do antagonista não é discordar — é fazer as perguntas que ninguém quer ouvir.",
    color: "from-secondary/30 to-secondary/5",
  },
]

export default function HostsPage() {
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Os Hosts
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Duas gerações, perspectivas distintas, um único propósito: 
              tirar você do eixo comum através de diálogos profundos e transformadores.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hosts */}
      <section className="px-6 pb-24">
        <div className="container mx-auto space-y-24">
          {hosts.map((host, index) => (
            <motion.article
              key={host.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`relative ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <div className={`relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br ${host.color}`}>
                  <Image
                    src={host.image}
                    alt={host.name}
                    fill
                    className="object-contain p-4 transition-transform duration-500 hover:scale-105"
                  />
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary/20 rounded-2xl -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-secondary/10 rounded-full blur-xl" />
              </motion.div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div>
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-sm font-semibold text-primary uppercase tracking-wider"
                  >
                    {host.role}
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-4xl md:text-5xl font-bold text-foreground mt-2"
                  >
                    {host.name}
                  </motion.h2>
                </div>

                <div className="space-y-4">
                  {host.bio.map((paragraph, pIndex) => (
                    <motion.p
                      key={pIndex}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + pIndex * 0.1 }}
                      className="text-muted-foreground leading-relaxed text-lg"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                {/* Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="relative pl-6 border-l-2 border-primary"
                >
                  <Quote className="absolute -left-3 -top-2 w-6 h-6 text-primary bg-background" />
                  <p className="text-xl font-medium text-foreground italic">
                    {host.quote}
                  </p>
                </motion.blockquote>


              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Chemistry Section */}
      <section className="px-6 py-24 bg-card">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
              Experiência{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                +
              </span>{" "}
              Estratégia
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Quando 76 anos de sabedoria encontram a mente analítica de uma nova geração, 
              o resultado são conversas que vão além do óbvio. É o choque criativo que 
              produz insights únicos — e que só o Fora da Curva pode oferecer.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {[
                { number: "07/05", label: "Data de Estreia" },
                { number: "2026", label: "O Ano do Lançamento" },
                { number: "2", label: "Gerações em Diálogo" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 rounded-2xl bg-background border border-border"
                >
                  <p className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    {stat.number}
                  </p>
                  <p className="text-muted-foreground mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
