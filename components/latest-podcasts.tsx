"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Play, Clock, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { fetchAllEpisodes, extractFeaturedImageUrl, formatDate, type EpisodeNode } from "@/lib/wordpress"

const fallbackPodcasts = [
  {
    id: "1",
    title: "Navigating Trust in Digital Payments",
    slug: "navigating-trust-digital-payments",
    date: new Date().toISOString(),
    content: "Exploring how urban residents build trust in mobile money platforms and digital financial services.",
    featuredImage: null,
    episodes: {
      episodeNumber: 12,
      duration: "42 min",
      audioUrl: null,
    },
    seriesTag: null,
    formats: null,
  },
  {
    id: "2",
    title: "Food Security in Growing Cities",
    slug: "food-security-growing-cities",
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Understanding the challenges and innovations in urban food systems across African cities.",
    featuredImage: null,
    episodes: {
      episodeNumber: 11,
      duration: "38 min",
      audioUrl: null,
    },
    seriesTag: null,
    formats: null,
  },
  {
    id: "3",
    title: "Transport and Urban Mobility",
    slug: "transport-urban-mobility",
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    content: "How people move through cities and the systems that enable or constrain their mobility.",
    featuredImage: null,
    episodes: {
      episodeNumber: 10,
      duration: "45 min",
      audioUrl: null,
    },
    seriesTag: null,
    formats: null,
  },
]

export function LatestPodcasts() {
  console.log("[v0] LatestPodcasts component rendering")

  const [podcasts, setPodcasts] = useState<EpisodeNode[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPodcasts() {
      try {
        const data = await fetchAllEpisodes({ first: 3 })
        if (data && data.length > 0) {
          setPodcasts(data)
          console.log("[v0] Loaded podcasts from GraphQL:", data.length)
        } else {
          console.log("[v0] No WordPress data, using fallback podcasts")
          setPodcasts(fallbackPodcasts as EpisodeNode[])
        }
      } catch (error) {
        console.error("[v0] Failed to load podcasts:", error)
        setPodcasts(fallbackPodcasts as EpisodeNode[])
      } finally {
        setLoading(false)
      }
    }
    loadPodcasts()
  }, [])

  if (loading) {
    return (
      <section className="border-b border-border/50 py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-10 w-64 rounded-xl bg-muted/50" />
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-muted/50" />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative border-b border-border/50 overflow-hidden py-8">
      <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-5xl font-bold text-foreground">Latest Episodes</h2>
            <p className="mt-3 text-lg text-muted-foreground">Stories from the field</p>
          </motion.div>
          <Link
            href="/podcast"
            className="group hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent sm:flex"
          >
            View all episodes
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {podcasts.map((podcast, index) => {
            const imageUrl = extractFeaturedImageUrl(podcast)
            const duration = podcast.episodes?.duration || "45 min"
            const date = formatDate(podcast.date)

            return (
              <motion.article
                key={podcast.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/podcast/${podcast.slug}`}>
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-lg transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-accent/20 group-hover:border-accent/50 card-image-light">
                    <Image
                      src={imageUrl || "/lagos-transport.jpg"}
                      alt={podcast.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 card-image-enhanced"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="rounded-full bg-accent p-5 shadow-2xl shadow-accent/50 backdrop-blur-sm"
                      >
                        <Play className="h-7 w-7 fill-accent-foreground text-accent-foreground" />
                      </motion.div>
                    </div>
                  </div>
                  <div className="mt-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{duration}</span>
                      <span>•</span>
                      <span>{date}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-accent line-clamp-2">
                      {podcast.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {podcast.content.replace(/<[^>]*>/g, "").substring(0, 150)}...
                    </p>
                  </div>
                </Link>
              </motion.article>
            )
          })}
        </div>

        <Link
          href="/podcast"
          className="mt-10 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent sm:hidden"
        >
          View all episodes
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
