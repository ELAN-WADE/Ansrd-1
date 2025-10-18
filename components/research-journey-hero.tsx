"use client"

import { motion } from "framer-motion"
import { BookOpen } from "lucide-react"
import Image from "next/image"

export function ResearchJourneyHero() {
  return (
    <section className="relative overflow-hidden bg-muted/30 py-20">
      <div className="absolute inset-0 overflow-hidden bg-background">
        <div className="absolute -left-1/4 top-1/4 h-[350px] w-[350px] rounded-full bg-accent/3 blur-3xl" />
        <div className="absolute -right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-primary/2 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center py-4 border-solid rounded-lg px-[70px] bg-input">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/african-urban-journey-research.jpg"
                alt="Urban research journey in African cities"
                fill
                className="object-cover card-image-enhanced pb-6"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent my-6 pb-3.5" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -left-6 top-12 bg-card/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-border"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
                  className="rounded-xl bg-accent/15 p-3"
                >
                  <BookOpen className="h-6 w-6 text-accent" />
                </motion.div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">Research Themes</div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-2xl font-bold text-foreground"
                  >
                    11
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -right-6 bottom-12 bg-card/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-border px-4"
            >
              <div className="flex items-center justify-center">
                <div className="relative h-20 w-20">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-muted/30"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeDasharray="251"
                      initial={{ strokeDashoffset: 251 }}
                      whileInView={{ strokeDashoffset: 60 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.6 }}
                      className="text-accent"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                      className="text-2xl font-bold text-accent"
                    >
                      92%
                    </motion.div>
                    <div className="text-xs text-muted-foreground">Impact</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-full bg-accent/10 px-4 text-sm font-semibold text-accent border border-accent/20 py-2 mt-4 mb-4"
            >
              Research That Matters
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-5xl font-bold leading-tight lg:text-6xl text-balance leading-[1.4rem] mb-4 text-muted-foreground"
            >
              We bring the{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-foreground">insight</span> to
              your urban journey.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg leading-relaxed text-pretty mb-1.5 text-foreground"
            >
              ANSRd! Labs transforms urban research in Africa. We offer you various pathways that allow you to
              understand everyday decisions in emerging markets through rigorous behavioral science.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg leading-relaxed text-pretty pb-2 my-4 text-foreground"
            >
              By engaging with our research, you will gain valuable insights, significantly improve your understanding,
              and build a network of like-minded researchers that will take you to the next level.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
