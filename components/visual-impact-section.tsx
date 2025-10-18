"use client"
import Image from "next/image"
import { motion } from "framer-motion"

export function VisualImpactSection() {
  return (
    <section className="relative py-20 overflow-hidden bg-muted/20">
      <div className="absolute inset-0 overflow-hidden border-t rounded-xl border-accent border-b border-none">
        <div className="absolute top-1/4 left-1/4 h-[400px] w-[400px] rounded-full bg-accent/3 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-[450px] w-[450px] rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10 mt-0 border-solid border-accent border-t border-b rounded-xl py-2.5">
        <div className="text-center mb-16 border-solid border-accent border-b">
          <h2 className="font-serif text-5xl font-bold text-foreground mb-6">
            Research That{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Transforms Cities
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Visual stories from our fieldwork across African urban centers
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-12 lg:col-span-7 relative h-[500px] rounded-3xl overflow-hidden group shadow-xl"
          >
            <Image
              src="/african-market-bustling.jpg"
              alt="Bustling African market"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105 card-image-enhanced"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="inline-block rounded-full bg-accent/90 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-white mb-3 border border-white/20">
                Food Systems
              </div>
              <h3 className="font-serif text-3xl font-bold text-white mb-2">Urban Food Systems</h3>
              <p className="text-white/90 text-lg">Understanding informal markets and food security</p>
            </div>
          </motion.div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative h-[240px] rounded-3xl overflow-hidden group shadow-xl"
            >
              <Image
                src="/digital-payment-africa.jpg"
                alt="Digital payments in Africa"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 card-image-enhanced"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-block rounded-full bg-primary/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-white mb-2 border border-white/20">
                  Trust & Technology
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-1">Digital Trust</h3>
                <p className="text-white/90 text-sm">Mobile money adoption</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative h-[240px] rounded-3xl overflow-hidden group shadow-xl"
            >
              <Image
                src="/public-transport-africa.jpg"
                alt="Public transport in Africa"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 card-image-enhanced"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-block rounded-full bg-accent/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-white mb-2 border border-white/20">
                  Transport
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-1">Urban Mobility</h3>
                <p className="text-white/90 text-sm">Transport systems research</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
