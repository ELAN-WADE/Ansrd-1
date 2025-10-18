"use client"

import { motion } from "framer-motion"
import { BookOpen, Headphones, FileText, Users, TrendingUp } from "lucide-react"
import Link from "next/link"

const features = [
  {
    title: "Research Library",
    description: "Access 30+ peer-reviewed research papers on African urban development",
    icon: FileText,
    href: "/research",
    span: "col-span-12 md:col-span-6 lg:col-span-4",
    color: "from-blue-500/20 to-blue-600/20",
  },
  {
    title: "Podcast Series",
    description: "50+ episodes exploring real-world challenges",
    icon: Headphones,
    href: "/podcast",
    span: "col-span-12 md:col-span-6 lg:col-span-4",
    color: "from-purple-500/20 to-purple-600/20",
  },
  {
    title: "Case Studies",
    description: "15+ in-depth analyses of urban interventions",
    icon: BookOpen,
    href: "/blog",
    span: "col-span-12 md:col-span-6 lg:col-span-4",
    color: "from-amber-500/20 to-amber-600/20",
  },
  {
    title: "Expert Network",
    description: "Connect with leading researchers and practitioners across Africa",
    icon: Users,
    href: "/team",
    span: "col-span-12 md:col-span-6 lg:col-span-6",
    color: "from-green-500/20 to-green-600/20",
  },
  {
    title: "Impact Metrics",
    description: "Track the real-world impact of research-informed interventions",
    icon: TrendingUp,
    href: "/about",
    span: "col-span-12 md:col-span-6 lg:col-span-6",
    color: "from-pink-500/20 to-pink-600/20",
  },
]

export function BentoGridShowcase() {
  return (
    <section className="px-6 bg-background py-9">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Everything You Need to Learn</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive resources for understanding urban challenges in African cities
          </p>
        </motion.div>

        <div className="grid grid-cols-12 gap-6 py-6 px-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={feature.span}
            >
              <Link href={feature.href}>
                <div className="group h-full p-8 rounded-2xl border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 bg-input">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br text-card ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="h-7 w-7 text-secondary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
