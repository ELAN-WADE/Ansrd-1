"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Bus,
  Shield,
  Utensils,
  Heart,
  GraduationCap,
  Home,
  Building2,
  Leaf,
  DollarSign,
  Palette,
  HeartPulse,
} from "lucide-react"
import { useEffect, useState } from "react"
import { fetchThemes, type WordPressTaxonomy } from "@/lib/wordpress"
import Image from "next/image"

const themeIcons: Record<string, any> = {
  transport: Bus,
  trust: Shield,
  food: Utensils,
  dignity: Heart,
  education: GraduationCap,
  health: HeartPulse,
  housing: Home,
  governance: Building2,
  environment: Leaf,
  economy: DollarSign,
  culture: Palette,
}

const themeColors: Record<string, string> = {
  transport: "text-[#3b82f6] bg-[#3b82f6]/10 hover:bg-[#3b82f6]/15 border-[#3b82f6]/20",
  trust: "text-[#8b5cf6] bg-[#8b5cf6]/10 hover:bg-[#8b5cf6]/15 border-[#8b5cf6]/20",
  food: "text-[#f59e0b] bg-[#f59e0b]/10 hover:bg-[#f59e0b]/15 border-[#f59e0b]/20",
  dignity: "text-[#ec4899] bg-[#ec4899]/10 hover:bg-[#ec4899]/15 border-[#ec4899]/20",
  education: "text-[#10b981] bg-[#10b981]/10 hover:bg-[#10b981]/15 border-[#10b981]/20",
  health: "text-[#06b6d4] bg-[#06b6d4]/10 hover:bg-[#06b6d4]/15 border-[#06b6d4]/20",
  housing: "text-[#f97316] bg-[#f97316]/10 hover:bg-[#f97316]/15 border-[#f97316]/20",
  governance: "text-[#6366f1] bg-[#6366f1]/10 hover:bg-[#6366f1]/15 border-[#6366f1]/20",
  environment: "text-[#22c55e] bg-[#22c55e]/10 hover:bg-[#22c55e]/15 border-[#22c55e]/20",
  economy: "text-[#eab308] bg-[#eab308]/10 hover:bg-[#eab308]/15 border-[#eab308]/20",
  culture: "text-[#a855f7] bg-[#a855f7]/10 hover:bg-[#a855f7]/15 border-[#a855f7]/20",
}

const themeImages: Record<string, string> = {
  transport: "/african-public-transport-bus.jpg",
  trust: "/digital-trust-mobile-payment-africa.jpg",
  food: "/african-food-market-vendors.jpg",
  dignity: "/african-community-dignity-respect.jpg",
}

export function ThemesShowcase() {
  const [themes, setThemes] = useState<WordPressTaxonomy[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchThemes()
      .then((data) => {
        setThemes(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  const fallbackThemes = [
    {
      id: 1,
      name: "Transport",
      slug: "transport",
      count: 24,
      description: "How people move through cities and the systems that enable or constrain mobility.",
    },
    {
      id: 2,
      name: "Trust",
      slug: "trust",
      count: 18,
      description: "Building confidence in institutions, services, and digital platforms.",
    },
    {
      id: 3,
      name: "Food",
      slug: "food",
      count: 21,
      description: "Food security, nutrition, and the economics of everyday meals.",
    },
    {
      id: 4,
      name: "Dignity",
      slug: "dignity",
      count: 15,
      description: "Respect, agency, and the human experience in urban systems.",
    },
    {
      id: 5,
      name: "Education",
      slug: "education",
      count: 19,
      description: "Learning, skill development, and access to knowledge.",
    },
    {
      id: 6,
      name: "Health",
      slug: "health",
      count: 17,
      description: "Healthcare access, wellness, and public health in urban environments.",
    },
    {
      id: 7,
      name: "Housing",
      slug: "housing",
      count: 14,
      description: "Shelter, affordability, and the right to adequate housing.",
    },
    {
      id: 8,
      name: "Governance",
      slug: "governance",
      count: 12,
      description: "Public administration, civic engagement, and institutional effectiveness.",
    },
    {
      id: 9,
      name: "Environment",
      slug: "environment",
      count: 16,
      description: "Sustainability, climate adaptation, and urban ecology.",
    },
    {
      id: 10,
      name: "Economy",
      slug: "economy",
      count: 20,
      description: "Livelihoods, markets, and economic opportunity in cities.",
    },
    {
      id: 11,
      name: "Culture",
      slug: "culture",
      count: 13,
      description: "Identity, heritage, and the cultural fabric of urban life.",
    },
  ]

  const displayThemes = themes.length > 0 ? themes : fallbackThemes

  const featuredThemes = displayThemes.slice(0, 4)

  return (
    <section className="bg-background py-8">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-serif text-4xl font-bold text-foreground lg:text-5xl text-balance">Explore by Theme</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
            Our research and stories organized around key themes that shape everyday life in African cities.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 bg-input py-8 px-8 rounded-xl">
          {featuredThemes.map((theme, index) => {
            const Icon = themeIcons[theme.slug] || Bus
            const colorClasses =
              themeColors[theme.slug] || "text-accent bg-accent/10 hover:bg-accent/15 border-accent/20"
            const imageUrl = themeImages[theme.slug]

            return (
              <motion.div
                key={theme.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  href={`/theme/${theme.slug}`}
                  className="group block h-full rounded-2xl border bg-card backdrop-blur-sm overflow-hidden transition-all hover:border-accent/50 hover:shadow-xl hover:-translate-y-2"
                >
                  {imageUrl && (
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={imageUrl || "/placeholder.svg"}
                        alt={theme.name}
                        fill
                        className="object-cover card-image-enhanced transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    <div className={`mb-4 inline-flex rounded-xl p-3 transition-all border ${colorClasses}`}>
                      <Icon className={`h-6 w-6 ${colorClasses.split(" ")[0]}`} />
                    </div>

                    <h3 className="mb-3 font-serif text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                      {theme.name}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {theme.description || `Explore ${theme.name.toLowerCase()} content`}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-semibold text-muted-foreground/70">{theme.count} items</div>
                      <div className="text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                        View →
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/themes"
            className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-8 py-4 text-base font-semibold text-accent border border-accent/20 transition-all hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-lg"
          >
            Explore All {displayThemes.length} Themes
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
