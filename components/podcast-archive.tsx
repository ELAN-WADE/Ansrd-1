"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Play, Clock, Search, Filter, Loader2 } from "lucide-react"
import {
  fetchPodcastEpisodes,
  fetchThemes,
  fetchSeries,
  type WordPressPost,
  type WordPressTaxonomy,
  extractFeaturedImage,
  extractTerms,
  stripHtml,
} from "@/lib/wordpress"

export function PodcastArchive() {
  const [episodes, setEpisodes] = useState<WordPressPost[]>([])
  const [themes, setThemes] = useState<WordPressTaxonomy[]>([])
  const [series, setSeries] = useState<WordPressTaxonomy[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null)
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null)

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const [episodesData, themesData, seriesData] = await Promise.all([
          fetchPodcastEpisodes({ per_page: 50, orderby: "date", order: "desc" }),
          fetchThemes(),
          fetchSeries(),
        ])

        console.log("[v0] Loaded episodes:", episodesData.length)
        setEpisodes(episodesData)
        setThemes(themesData)
        setSeries(seriesData)
      } catch (error) {
        console.error("[v0] Error loading podcast data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Filter episodes
  const filteredEpisodes = episodes.filter((episode) => {
    const matchesSearch =
      episode.title.rendered.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stripHtml(episode.excerpt.rendered).toLowerCase().includes(searchQuery.toLowerCase())

    const episodeThemes = extractTerms(episode, "theme")
    const matchesTheme = !selectedTheme || episodeThemes.some((t) => t.slug === selectedTheme)

    const episodeSeries = extractTerms(episode, "series")
    const matchesSeries = !selectedSeries || episodeSeries.some((s) => s.slug === selectedSeries)

    return matchesSearch && matchesTheme && matchesSeries
  })

  const featuredEpisodes = filteredEpisodes.slice(0, 3)
  const olderEpisodes = filteredEpisodes.slice(3)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-border bg-surface py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="font-serif text-5xl font-bold text-foreground">Podcast</h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              Stories from the field exploring everyday decisions in African cities. Subscribe on your favorite
              platform.
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-8 max-w-3xl space-y-4"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground-subtle" />
              <input
                type="text"
                placeholder="Search episodes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-border bg-background py-3 pl-12 pr-4 text-foreground placeholder:text-foreground-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
              />
            </div>

            {/* Theme Filter */}
            {themes.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Filter className="h-4 w-4 text-foreground-subtle" />
                <span className="text-sm text-foreground-subtle">Theme:</span>
                <button
                  onClick={() => setSelectedTheme(null)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    selectedTheme === null
                      ? "bg-accent text-white shadow-lg shadow-accent/30"
                      : "border border-border bg-surface text-foreground-muted hover:bg-surface-elevated hover:border-accent/50"
                  }`}
                >
                  All
                </button>
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme.slug)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                      selectedTheme === theme.slug
                        ? "bg-accent text-white shadow-lg shadow-accent/30"
                        : "border border-border bg-surface text-foreground-muted hover:bg-surface-elevated hover:border-accent/50"
                    }`}
                  >
                    {theme.name}
                  </button>
                ))}
              </div>
            )}

            {/* Series Filter */}
            {series.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Filter className="h-4 w-4 text-foreground-subtle" />
                <span className="text-sm text-foreground-subtle">Series:</span>
                <button
                  onClick={() => setSelectedSeries(null)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    selectedSeries === null
                      ? "bg-accent text-white shadow-lg shadow-accent/30"
                      : "border border-border bg-surface text-foreground-muted hover:bg-surface-elevated hover:border-accent/50"
                  }`}
                >
                  All
                </button>
                {series.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSeries(s.slug)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                      selectedSeries === s.slug
                        ? "bg-accent text-white shadow-lg shadow-accent/30"
                        : "border border-border bg-surface text-foreground-muted hover:bg-surface-elevated hover:border-accent/50"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Loading State */}
      {loading && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-accent" />
            <p className="mt-4 text-foreground-muted">Loading episodes...</p>
          </div>
        </section>
      )}

      {/* Featured Episodes */}
      {!loading && featuredEpisodes.length > 0 && (
        <section className="border-b border-border py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">Latest Episodes</h2>
            <div className="grid gap-8 lg:grid-cols-3">
              <AnimatePresence mode="wait">
                {featuredEpisodes.map((episode, index) => {
                  const featuredImage = extractFeaturedImage(episode)
                  const episodeThemes = extractTerms(episode, "theme")
                  const duration = episode.acf?.duration || "45 min"

                  return (
                    <motion.article
                      key={episode.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="group cursor-pointer"
                    >
                      <Link href={`/podcast/${episode.slug}`}>
                        <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-surface shadow-lg transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-accent/20">
                          <Image
                            src={featuredImage || "/placeholder.svg?height=400&width=600"}
                            alt={stripHtml(episode.title.rendered)}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80" />
                          <div className="absolute bottom-4 left-4 right-4 z-10">
                            {episodeThemes[0] && (
                              <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg">
                                {episodeThemes[0].name}
                              </span>
                            )}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <div className="rounded-full bg-accent p-5 shadow-2xl shadow-accent/50 transition-transform duration-300 group-hover:scale-110">
                              <Play className="h-8 w-8 fill-white text-white" />
                            </div>
                          </div>
                        </div>
                        <div className="mt-4">
                          <div className="flex items-center gap-2 text-xs text-foreground-subtle">
                            <Clock className="h-3 w-3" />
                            <span>{duration}</span>
                            <span>•</span>
                            <span>{new Date(episode.date).toLocaleDateString()}</span>
                          </div>
                          <h3 className="mt-2 font-serif text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-accent">
                            {stripHtml(episode.title.rendered)}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground-muted">
                            {stripHtml(episode.excerpt.rendered)}
                          </p>
                        </div>
                      </Link>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* Older Episodes */}
      {!loading && olderEpisodes.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">More Episodes</h2>
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                {olderEpisodes.map((episode, index) => {
                  const featuredImage = extractFeaturedImage(episode)
                  const episodeThemes = extractTerms(episode, "theme")
                  const duration = episode.acf?.duration || "45 min"

                  return (
                    <motion.article
                      key={episode.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="group"
                    >
                      <Link href={`/podcast/${episode.slug}`}>
                        <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-6 shadow-md transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 md:flex-row">
                          <div className="relative aspect-video w-full overflow-hidden rounded-lg md:w-64">
                            <Image
                              src={featuredImage || "/placeholder.svg?height=200&width=300"}
                              alt={stripHtml(episode.title.rendered)}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                              <div className="rounded-full bg-accent/90 p-3 shadow-lg">
                                <Play className="h-5 w-5 fill-white text-white" />
                              </div>
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                              {episodeThemes[0] && (
                                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                                  {episodeThemes[0].name}
                                </span>
                              )}
                              <span className="flex items-center gap-1 text-xs text-foreground-subtle">
                                <Clock className="h-3 w-3" />
                                {duration}
                              </span>
                              <span className="text-xs text-foreground-subtle">
                                {new Date(episode.date).toLocaleDateString()}
                              </span>
                            </div>
                            <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-foreground transition-colors group-hover:text-accent">
                              {stripHtml(episode.title.rendered)}
                            </h3>
                            <p className="mt-2 leading-relaxed text-foreground-muted">
                              {stripHtml(episode.excerpt.rendered)}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {!loading && filteredEpisodes.length === 0 && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <p className="text-lg text-foreground-muted">No episodes found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("")
                setSelectedTheme(null)
                setSelectedSeries(null)
              }}
              className="mt-4 text-accent hover:underline"
            >
              Clear all filters
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
