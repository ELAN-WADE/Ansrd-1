"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.5])

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const images = [
    "/hero-african-city-street.jpg",
    "/african-urban-journey-research.jpg",
    "/african-public-transport-bus.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section ref={ref} className="relative overflow-hidden bg-background">
      <div className="absolute -left-32 top-20 h-[350px] w-[350px] bg-accent/4 rounded-full blur-3xl" />
      <div className="absolute -right-40 top-40 h-[400px] w-[400px] bg-primary/3 rounded-full blur-3xl" />

      <motion.div style={{ opacity }} className="relative z-20 mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Left column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left flex flex-col justify-center order-2 lg:order-1"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-foreground lg:text-6xl text-balance"
            >
              Understanding everyday decisions in{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                African cities
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance"
            >
              We apply human-centered and behavioral science to understand real-world problems in emerging markets. Our
              research informs better solutions for a more equitable world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 grid grid-cols-2 gap-6"
            >
              <div>
                <div className="text-sm font-medium text-muted-foreground">Active Researchers</div>
                <div className="text-3xl font-bold text-foreground">25+</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Publications</div>
                <div className="text-3xl font-bold text-foreground">50+</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 flex flex-col items-start gap-4 sm:flex-row"
            >
              <Link
                href="/research"
                className="group flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground shadow-lg transition-all hover:gap-3 hover:bg-accent/90 hover:shadow-xl"
              >
                Explore Research
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                className="rounded-full border-2 bg-background/50 px-8 py-4 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-background/80 hover:border-accent/50 border-amber-400"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          {/* Right column - Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-1 lg:order-2 flex flex-col items-center"
          >
            <div className="relative w-full h-[400px] lg:h-[450px] overflow-hidden rounded-3xl shadow-2xl">
              {images.map((image, index) => (
                <motion.div
                  key={image}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`African urban research insights ${index + 1}`}
                    fill
                    className="object-cover object-center card-image-enhanced"
                    priority={index === 0}
                  />
                </motion.div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 w-full grid grid-cols-4 gap-4 mb-6"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">0+</div>
                <div className="text-xs text-muted-foreground">Episodes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">0+</div>
                <div className="text-xs text-muted-foreground">Research Papers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">0+</div>
                <div className="text-xs text-muted-foreground">Case Studies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">11+</div>
                <div className="text-xs text-muted-foreground">Themes</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
