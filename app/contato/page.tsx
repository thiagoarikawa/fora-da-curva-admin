"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Handshake, Radio, ArrowRight, Youtube, Instagram, Copy, Check } from "lucide-react"
import { useState } from "react"

const contactTopics = [
  {
    icon: Handshake,
    title: "Parcerias",
    description: "Interessado em uma parceria estratégica? Vamos conversar sobre como podemos criar valor juntos.",
  },
  {
    icon: Radio,
    title: "Imprensa",
    description: "Jornalistas e veículos de mídia, entrem em contato para entrevistas e materiais de imprensa.",
  },
  {
    icon: Mail,
    title: "Fale Conosco",
    description: "Sugestões, feedback ou apenas quer bater um papo? Estamos aqui para ouvir você.",
  },
]

const EMAIL = "foradacurvahubdedialogos@gmail.com"

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [copied, setCopied] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/foradacurvahubdedialogos@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `[Site Fora da Curva] ${formData.subject}`,
          message: formData.message,
        }),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus("idle"), 5000)
    }
  }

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
              Vamos Conversar
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Seja para parcerias, imprensa ou apenas para compartilhar uma ideia — 
              estamos sempre interessados em conexões que façam sentido.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Box Unificado */}
      <section className="px-6 pb-16">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-4xl mx-auto p-8 md:p-12 rounded-3xl bg-card border border-border"
          >
            {/* Tópicos */}
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              {contactTopics.map((topic, index) => (
                <div key={topic.title} className="text-center md:text-left">
                  <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-4 mx-auto md:mx-0">
                    <topic.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-border my-8" />

            {/* Email e Instagram */}
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Entre em contato por e-mail ou pelo direct do Instagram:
              </p>
              
              {/* Email com botão de copiar */}
              <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-muted/50 border border-border mb-6">
                <Mail className="w-5 h-5 text-primary" />
                <a 
                  href={`mailto:${EMAIL}`}
                  className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {EMAIL}
                </a>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg hover:bg-background transition-colors"
                  title="Copiar e-mail"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Redes Sociais */}
      <section className="px-6 pb-16">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8"
          >
            Conecte-se Conosco
          </motion.h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 max-w-2xl mx-auto">
            {/* YouTube Card */}
            <motion.a
              href="https://www.youtube.com/@ForadaCurva-HubdeDi%C3%A1logos"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-4 p-6 rounded-2xl bg-card border border-border hover:border-red-500/30 hover:shadow-lg hover:shadow-red-500/10 transition-all w-full sm:w-auto"
            >
              <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-red-600/30">
                <Youtube className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-foreground text-lg">YouTube</p>
                <p className="text-sm text-muted-foreground">Inscreva-se no canal</p>
              </div>
            </motion.a>

            {/* Instagram Card */}
            <motion.a
              href="https://www.instagram.com/foradacurvahubdedialogos/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-4 p-6 rounded-2xl bg-card border border-border hover:border-pink-500/30 hover:shadow-lg hover:shadow-pink-500/10 transition-all w-full sm:w-auto"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-pink-500/30">
                <Instagram className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-foreground text-lg">Instagram</p>
                <p className="text-sm text-muted-foreground">Siga para novidades</p>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="px-6 py-24 bg-card">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Envie sua Mensagem
              </h2>
              <p className="text-muted-foreground mb-8">
                Preencha o formulário abaixo e retornaremos em até 48 horas.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Nome
                    </label>
                    <Input
                      id="name"
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-background border-border focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      E-mail
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-background border-border focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground">
                    Assunto
                  </label>
                  <Input
                    id="subject"
                    placeholder="Sobre o que gostaria de falar?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Conte-nos mais sobre sua proposta ou ideia..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-background border-border focus:border-primary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 disabled:opacity-50"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                  {!isSubmitting && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
                
                {submitStatus === "success" && (
                  <p className="text-green-600 text-sm mt-4">
                    Mensagem enviada com sucesso! Retornaremos em breve.
                  </p>
                )}
                
                {submitStatus === "error" && (
                  <p className="text-red-600 text-sm mt-4">
                    Erro ao enviar mensagem. Por favor, tente novamente ou envie diretamente para {EMAIL}
                  </p>
                )}
              </form>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-12"
            >
              {/* Info Box */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Por que se conectar conosco?
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span>Acesso a uma audiência engajada e intelectualmente curiosa</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                    <span>Parcerias autênticas que fazem sentido para todos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span>Conteúdo de alta qualidade com produção premium</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                    <span>Posicionamento único no mercado de podcasts</span>
                  </li>
                </ul>
              </div>

              {/* Quote */}
              <blockquote className="text-xl font-medium text-foreground italic border-l-2 border-primary pl-6">
                {'"'}Grandes conexões começam com uma conversa. Vamos iniciar a nossa?{'"'}
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
