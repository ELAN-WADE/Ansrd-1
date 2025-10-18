"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Microscope, Podcast, BarChart3, Lightbulb, Users, ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"

const services = [
  {
    icon: Microscope,
    title: "Applied Research & Insights",
    description:
      "Custom research projects combining qualitative and quantitative methods to answer your most pressing questions about urban systems and decision-making.",
    deliverables: [
      "Mixed-methods research design",
      "Ethnographic studies and interviews",
      "Survey design and analysis",
      "Comprehensive reports with actionable insights",
    ],
  },
  {
    icon: Podcast,
    title: "Podcast & Multimedia Storytelling",
    description:
      "Transform complex research into engaging narratives through podcast production, video content, and multimedia storytelling.",
    deliverables: [
      "Podcast concept and production",
      "Interview facilitation",
      "Audio and video editing",
      "Distribution and promotion strategy",
    ],
  },
  {
    icon: BarChart3,
    title: "Data Analysis & Visualization",
    description: "Turn raw data into compelling visual stories that communicate insights clearly to diverse audiences.",
    deliverables: [
      "Statistical analysis",
      "Interactive dashboards",
      "Custom data visualizations",
      "Data storytelling workshops",
    ],
  },
  {
    icon: Lightbulb,
    title: "Policy & Advocacy Research",
    description:
      "Evidence-based policy analysis and advocacy support grounded in decision science and contextual understanding.",
    deliverables: [
      "Policy review and recommendations",
      "Impact assessments",
      "Stakeholder engagement strategies",
      "Evidence briefs for policymakers",
    ],
  },
  {
    icon: Users,
    title: "Human-Centered Design Workshops",
    description:
      "Collaborative workshops that bring together stakeholders to co-create solutions based on research insights.",
    deliverables: [
      "Workshop design and facilitation",
      "Participatory research methods",
      "Prototyping and testing",
      "Implementation roadmaps",
    ],
  },
]

const caseStudies = [
  {
    title: "Transport Policy Impact Assessment",
    client: "Lagos State Government",
    description:
      "Evaluated the economic and social impacts of motorcycle taxi regulations, providing evidence-based recommendations for policy refinement.",
    outcomes: ["Policy adjustments implemented", "15% reduction in negative impacts", "Improved stakeholder buy-in"],
  },
  {
    title: "Digital Financial Services Research",
    client: "Major Fintech Company",
    description:
      "Conducted mixed-methods research to understand trust barriers in mobile money adoption across three countries.",
    outcomes: ["Product redesign based on insights", "40% increase in adoption", "Expanded to new markets"],
  },
]

export function ServicesContent() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface py-24">
        {/* Circular background elements */}
        <div className="circle-bg absolute -right-20 top-10 h-80 w-80 bg-citrus" />
        <div className="circle-bg absolute -left-32 bottom-0 h-96 w-96 bg-education" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="font-serif text-5xl font-bold text-foreground lg:text-6xl">What We Do</h1>
            <p className="mt-6 text-xl leading-relaxed text-foreground-muted">
              Driving insight through research and design. We partner with governments, NGOs, and private sector
              organizations to turn research insights into actionable change.
            </p>

            <div className="mt-12 overflow-hidden rounded-xl">
              <Image
                src="/research-services-hero.jpg"
                alt="Research and consulting services"
                width={1200}
                height={500}
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-border py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass group rounded-xl p-8 transition-all hover:shadow-lg"
              >
                <div className="mb-4 inline-flex rounded-lg bg-citrus/10 p-3">
                  <service.icon className="h-8 w-8 text-citrus" />
                </div>
                <h3 className="mb-3 font-serif text-2xl font-bold text-foreground">{service.title}</h3>
                <p className="mb-6 leading-relaxed text-foreground-muted">{service.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-wider text-foreground-subtle">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground-muted">
                        <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-citrus" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Highlights */}
      <section className="border-b border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-serif text-4xl font-bold text-foreground">Impact Highlights</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              Our work spans multiple countries and sectors, creating meaningful change.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 max-w-5xl">
            <Image
              src="/impact-map-africa.jpg"
              alt="Map showing ANSRd Labs impact across Africa"
              width={1400}
              height={600}
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { label: "Projects Completed", value: "75+" },
              { label: "Partner Organizations", value: "40+" },
              { label: "Countries Covered", value: "12" },
              { label: "People Reached", value: "500K+" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="glass rounded-xl p-6 text-center"
              >
                <div className="font-serif text-4xl font-bold text-citrus">{stat.value}</div>
                <div className="mt-2 text-sm text-foreground-muted">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="border-b border-border py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-serif text-4xl font-bold text-foreground">Case Studies</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              Examples of how we've helped organizations turn insights into impact.
            </p>
          </motion.div>

          <div className="mt-16 space-y-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-xl p-8"
              >
                <div className="mb-2 text-sm text-citrus">{study.client}</div>
                <h3 className="mb-3 font-serif text-2xl font-bold text-foreground">{study.title}</h3>
                <p className="mb-6 leading-relaxed text-foreground-muted">{study.description}</p>
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground-subtle">
                    Key Outcomes
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {study.outcomes.map((outcome, i) => (
                      <span
                        key={i}
                        className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-foreground"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
            <h2 className="font-serif text-4xl font-bold text-foreground">Partner With Us</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              Have a project in mind? Get in touch to discuss how we can help turn your insights into impact.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-citrus px-8 py-3 text-sm font-medium text-white transition-all hover:gap-3 hover:bg-citrus-dark"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
