"use client"

import { motion } from "framer-motion"
import { Sparkles, Zap, Target, Rocket } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Ruptura com o Comum",
    description: "Não somos mais um podcast. Somos um movimento intelectual que desafia convenções.",
  },
  {
    icon: Zap,
    title: "Duas Gerações, Uma Visão",
    description: "A experiência de 76 anos encontra a estratégia de uma nova geração. Juntos, redefinimos diálogos.",
  },
  {
    icon: Target,
    title: "Profundidade Real",
    description: "Conversas que vão além da superfície. Aqui, cada ideia é explorada em sua totalidade.",
  },
  {
    icon: Rocket,
    title: "Futuro em Construção",
    description: "Não apenas discutimos o futuro — ajudamos você a construí-lo.",
  },
]

export function WhySection() {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Por que{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Fora da Curva
            </span>
            ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Porque o comum já foi explorado. É hora de ir além.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex gap-6 p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-2xl md:text-3xl font-medium text-foreground italic max-w-4xl mx-auto leading-relaxed">
            {'"'}O futuro pertence àqueles que ousam questionar o presente.{'"'}
          </p>
          <cite className="block mt-4 text-muted-foreground not-italic">
            — Fora da Curva
          </cite>
        </motion.blockquote>
      </div>
    </section>
  )
}
