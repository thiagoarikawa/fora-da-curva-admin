"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const pillars = [
  {
    image: "/images/pillar-ideias.jpg",
    title: "Ideias",
    description: "Pensamentos disruptivos que desafiam o status quo",
  },
  {
    image: "/images/pillar-cultura.jpg",
    title: "Cultura",
    description: "Expressões artísticas e movimentos que moldam gerações",
  },
  {
    image: "/images/pillar-tecnologia.jpg",
    title: "Tecnologia",
    description: "Inovações que transformam a forma como vivemos",
  },
  {
    image: "/images/pillar-ciencia.jpg",
    title: "Ciência",
    description: "Descobertas que expandem os limites do conhecimento",
  },
  {
    image: "/images/pillar-comportamento.jpg",
    title: "Comportamento",
    description: "Padrões humanos e a psicologia das decisões",
  },
  {
    image: "/images/pillar-sociedade.jpg",
    title: "Sociedade",
    description: "Dinâmicas sociais e o futuro da coletividade",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function PillarsSection() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Nossos Pilares
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Seis áreas que definem nossa jornada de exploração intelectual
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative rounded-2xl overflow-hidden bg-background border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              </div>
              
              {/* Content */}
              <div className="relative p-6 -mt-12">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
