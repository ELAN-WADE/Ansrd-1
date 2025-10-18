"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Calendar, Clock, Search, Filter, BookOpen, Tag } from "lucide-react"
import { fetchBlogPosts, fetchTaxonomy, extractTerms, extractFeaturedImage } from "@/lib/wordpress"
import type { Post, TaxonomyTerm } from "@/lib/wordpress"
import Image from "next/image"

export function BlogArchive() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null)
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null)

  const [articles, setArticles] = useState<Post[]>([])
  const [themes, setThemes] = useState<TaxonomyTerm[]>([])
  const [series, setSeries] = useState<TaxonomyTerm[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const [articlesData, themesData, seriesData] = await Promise.all([
          fetchBlogPosts(50),
          fetchTaxonomy("theme"),
          fetchTaxonomy("series"),
        ])

        setArticles(articlesData)
        setThemes(themesData)
        setSeries(seriesData)
      } catch (error) {
        console.error("[v0] Error loading blog data:", error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.rendered.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.rendered.toLowerCase().includes(searchQuery.toLowerCase())

    const articleThemes = extractTerms(article, "theme")
    const articleSeries = extractTerms(article, "series")

    const matchesTheme = !selectedTheme || articleThemes.some((t) => t.slug === selectedTheme)
    const matchesSeries = !selectedSeries || articleSeries.some((s) => s.slug === selectedSeries)

    return matchesSearch && matchesTheme && matchesSeries
  })

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden border-b border-border/50 bg-gradient-to-br from-surface via-background to-surface py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,175,63,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(239,175,63,0.05),transparent_50%)]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-medium text-accent backdrop-blur-sm">
              <BookOpen className="h-4 w-4" />
              Blog & Insights
            </div>
            <h1 className="font-serif text-6xl font-bold text-foreground">Blog</h1>
            <p className="mt-6 text-lg leading-relaxed text-foreground-muted">
              Insights, analysis, and stories exploring decision science and everyday life in African cities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-12 max-w-4xl"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground-subtle" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-border/50 bg-surface/80 py-4 pl-12 pr-4 text-foreground backdrop-blur-sm placeholder:text-foreground-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="mt-6 space-y-4 rounded-xl border border-border/50 bg-surface/80 p-6 backdrop-blur-sm">
              {/* Theme Filter */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Tag className="h-4 w-4" />
                  Theme
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedTheme(null)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                      selectedTheme === null
                        ? "bg-accent text-white shadow-lg shadow-accent/20"
                        : "border border-border bg-background text-foreground-muted hover:border-accent/50 hover:bg-surface"
                    }`}
                  >
                    All Themes
                  </button>
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme.slug)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        selectedTheme === theme.slug
                          ? "bg-accent text-white shadow-lg shadow-accent/20"
                          : "border border-border bg-background text-foreground-muted hover:border-accent/50 hover:bg-surface"
                      }`}
                    >
                      {theme.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Series Filter */}
              {series.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Filter className="h-4 w-4" />
                    Series
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedSeries(null)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        selectedSeries === null
                          ? "bg-accent text-white shadow-lg shadow-accent/20"
                          : "border border-border bg-background text-foreground-muted hover:border-accent/50 hover:bg-surface"
                      }`}
                    >
                      All Series
                    </button>
                    {series.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedSeries(s.slug)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                          selectedSeries === s.slug
                            ? "bg-accent text-white shadow-lg shadow-accent/20"
                            : "border border-border bg-background text-foreground-muted hover:border-accent/50 hover:bg-surface"
                        }`}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse rounded-xl border border-border bg-surface p-6">
                  <div className="aspect-video w-full rounded-lg bg-surface-elevated" />
                  <div className="mt-4 h-4 w-20 rounded bg-surface-elevated" />
                  <div className="mt-4 h-6 w-full rounded bg-surface-elevated" />
                  <div className="mt-2 h-4 w-3/4 rounded bg-surface-elevated" />
                </div>
              ))}
            </div>
          ) : filteredArticles.length > 0 ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedTheme}-${selectedSeries}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredArticles.map((article, index) => {
                  const articleThemes = extractTerms(article, "theme")
                  const featuredImage = extractFeaturedImage(article)

                  return (
                    <motion.article
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="group relative"
                    >
                      <Link href={`/blog/${article.id}`}>
                        <div className="relative h-full overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1">
                          {featuredImage && (
                            <div className="relative aspect-video w-full overflow-hidden">
                              <Image
                                src={featuredImage || "/placeholder.svg"}
                                alt={article.title.rendered}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
                            </div>
                          )}

                          <div className="p-6">
                            {articleThemes[0] && (
                              <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
                                {articleThemes[0].name}
                              </span>
                            )}

                            <h3 className="mt-4 font-serif text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-accent">
                              {article.title.rendered}
                            </h3>

                            <div
                              className="mt-3 line-clamp-3 text-sm leading-relaxed text-foreground-muted"
                              dangerouslySetInnerHTML={{ __html: article.excerpt.rendered }}
                            />

                            <div className="mt-6 flex items-center gap-3 border-t border-border pt-4 text-xs text-foreground-subtle">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(article.date).toLocaleDateString()}
                              </span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />5 min read
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
              <BookOpen className="mx-auto h-16 w-16 text-foreground-subtle" />
              <p className="mt-4 text-lg text-foreground-muted">No articles found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedTheme(null)
                  setSelectedSeries(null)
                  setSearchQuery("")
                }}
                className="mt-4 text-sm text-accent hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}
