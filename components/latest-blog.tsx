"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { useEffect, useState } from "react"
import { fetchAllPosts, formatDate, type PostNode } from "@/lib/wordpress"

const fallbackArticles = [
  {
    id: "1",
    title: "The Future of Urban Mobility in African Cities",
    slug: "future-urban-mobility-african-cities",
    date: new Date().toISOString(),
    excerpt: "Exploring emerging trends and innovations in how people move through rapidly growing urban centers.",
    content: "Exploring emerging trends and innovations in how people move through rapidly growing urban centers.",
    featuredImage: null,
    posts: {
      decksubtitle: "How technology and policy are reshaping transportation",
      estimatedReadTime: "8 min read",
      externalMirror: null,
      reference: null,
      pullQoutes: null,
    },
    seriesTag: null,
    formats: null,
  },
  {
    id: "2",
    title: "Building Trust in Digital Financial Services",
    slug: "building-trust-digital-financial-services",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    excerpt: "What makes people trust mobile money platforms and how providers can strengthen that trust.",
    content: "What makes people trust mobile money platforms and how providers can strengthen that trust.",
    featuredImage: null,
    posts: {
      decksubtitle: "Insights from behavioral research on digital payments",
      estimatedReadTime: "6 min read",
      externalMirror: null,
      reference: null,
      pullQoutes: null,
    },
    seriesTag: null,
    formats: null,
  },
  {
    id: "3",
    title: "Education Access and Quality in Urban Settings",
    slug: "education-access-quality-urban",
    date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    excerpt: "Understanding the barriers and opportunities for quality education in growing African cities.",
    content: "Understanding the barriers and opportunities for quality education in growing African cities.",
    featuredImage: null,
    posts: {
      decksubtitle: "Research insights on urban education systems",
      estimatedReadTime: "7 min read",
      externalMirror: null,
      reference: null,
      pullQoutes: null,
    },
    seriesTag: null,
    formats: null,
  },
]

export function LatestBlog() {
  const [articles, setArticles] = useState<PostNode[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadArticles() {
      try {
        const data = await fetchAllPosts({ first: 3 })
        if (data && data.length > 0) {
          setArticles(data)
          console.log("[v0] Loaded blog posts from GraphQL:", data.length)
        } else {
          console.log("[v0] No WordPress data, using fallback articles")
          setArticles(fallbackArticles as PostNode[])
        }
      } catch (error) {
        console.error("[v0] Failed to load blog posts:", error)
        setArticles(fallbackArticles as PostNode[])
      } finally {
        setLoading(false)
      }
    }
    loadArticles()
  }, [])

  if (loading) {
    return (
      <section className="border-b border-border/50 py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-10 w-64 rounded-xl bg-card/50" />
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 rounded-2xl bg-card/50" />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative border-b border-border/50 py-28 overflow-hidden">
      <div className="absolute bottom-10 right-20 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-5xl font-bold text-foreground">Latest Articles</h2>
            <p className="mt-3 text-lg text-muted-foreground">Insights and analysis</p>
          </motion.div>
          <Link
            href="/blog"
            className="group hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent sm:flex"
          >
            View all articles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => {
            const date = formatDate(article.date)
            const readTime = article.posts?.estimatedReadTime || "5 min read"
            const excerpt = article.posts?.decksubtitle || article.excerpt.replace(/<[^>]*>/g, "").substring(0, 120)

            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link href={`/blog/${article.slug}`}>
                  <div className="h-full rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1">
                    <h3 className="font-serif text-2xl font-semibold leading-tight text-foreground transition-colors group-hover:text-accent line-clamp-3">
                      {article.title}
                    </h3>
                    <p className="mt-4 line-clamp-3 leading-relaxed text-muted-foreground">{excerpt}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-5">
                      <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            )
          })}
        </div>

        <Link
          href="/blog"
          className="mt-10 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent sm:hidden"
        >
          View all articles
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
