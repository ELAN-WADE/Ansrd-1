"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Target, Users, Lightbulb, Globe, ArrowRight } from "lucide-react"
import Image from "next/image"

const milestones = [
  { year: "2020", title: "Founded", description: "ANSRd! Labs established to bridge research and practice" },
  { year: "2021", title: "First Research", description: "Published groundbreaking mobility study in Lagos" },
  { year: "2022", title: "Podcast Launch", description: "Started sharing stories from the field" },
  { year: "2023", title: "Regional Expansion", description: "Extended research across West and East Africa" },
  { year: "2024", title: "50+ Publications", description: "Reached milestone of 50 research outputs" },
]

const values = [
  {
    icon: Target,
    title: "Evidence-Based",
    description: "We ground our work in rigorous research and real-world observation.",
  },
  {
    icon: Users,
    title: "People-Centered",
    description: "We prioritize the voices and experiences of those we study.",
  },
  {
    icon: Lightbulb,
    title: "Actionable Insights",
    description: "We translate research into practical recommendations for change.",
  },
  {
    icon: Globe,
    title: "Contextual Understanding",
    description: "We recognize that solutions must fit local realities and constraints.",
  },
]

const stats = [
  { value: "50+", label: "Research Projects" },
  { value: "15+", label: "Cities Studied" },
  { value: "30+", label: "Team Members" },
  { value: "100K+", label: "People Reached" },
]

const partners = ["World Bank", "Gates Foundation", "African Development Bank", "USAID", "UK Aid", "Ford Foundation"]

export function AboutContent() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface py-24">
        <div className="circle-bg absolute -right-20 top-10 h-80 w-80 bg-citrus" />
        <div className="circle-bg absolute -left-32 bottom-0 h-96 w-96 bg-education" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="font-serif text-5xl font-bold text-foreground lg:text-6xl">About ANSRd! Labs</h1>
            <p className="mt-6 text-xl leading-relaxed text-foreground-muted">
              We're a research organization dedicated to understanding everyday decisions in African cities and
              translating insights into actionable change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="border-b border-border py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-4xl font-bold text-foreground">Our Mission</h2>
              <p className="mt-6 text-lg leading-relaxed text-foreground-muted">
                We believe that better policy and practice start with better understanding. Through rigorous research,
                engaging storytelling, and decision science, we explore how people navigate transport, trust, food,
                dignity, and education in African cities.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
                Our work bridges the gap between academic research and practical application, making insights accessible
                to policymakers, practitioners, and the public.
              </p>

              <div className="mt-8 overflow-hidden rounded-xl">
                <Image
                  src="/african-researchers-collaboration.jpg"
                  alt="Researchers collaborating on urban studies"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass rounded-xl p-6 text-center"
                >
                  <div className="font-serif text-4xl font-bold text-citrus">{stat.value}</div>
                  <div className="mt-2 text-sm text-foreground-muted">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-serif text-4xl font-bold text-foreground">Our Values</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              These principles guide everything we do, from research design to stakeholder engagement.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-xl border border-border bg-background p-6"
              >
                <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                  <value.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-muted">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-border py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-serif text-4xl font-bold text-foreground">Our Journey</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              Key milestones in our growth and impact.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 max-w-4xl">
            <Image
              src="/ansrd-timeline-illustration.jpg"
              alt="ANSRd Labs journey timeline"
              width={1200}
              height={400}
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                      {milestone.year}
                    </div>
                    {index < milestones.length - 1 && <div className="mt-2 h-full w-0.5 bg-border" />}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="font-serif text-xl font-semibold text-foreground">{milestone.title}</h3>
                    <p className="mt-2 leading-relaxed text-foreground-muted">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="border-b border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-serif text-4xl font-bold text-foreground">Partners & Funders</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              We're grateful to work with organizations committed to evidence-based change.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-3"
          >
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center rounded-lg border border-border bg-background p-6 text-center"
              >
                <span className="font-medium text-foreground-muted">{partner}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-serif text-4xl font-bold text-foreground">Work With Us</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              Interested in collaboration, consulting, or learning more about our work?
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group flex items-center gap-2 rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-all hover:gap-3"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/team"
                className="rounded-full border border-border px-8 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
              >
                Meet the Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
