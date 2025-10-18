"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Calendar, Clock, User, Share2, ChevronRight, Loader2 } from "lucide-react"
import { fetchPosts, extractTerms, type WordPressPost } from "@/lib/wordpress"

interface BlogData {
  id: number
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  theme: string
  themeColor: string
  relatedContent: Array<{ type: string; title: string; href: string }>
}

// Fallback data
const fallbackData: BlogData = {
  id: 1,
  title: "Why Scarcity Mindset Matters for Urban Policy",
  excerpt:
    "Decision science research shows how resource constraints shape everyday choices in ways policymakers often overlook.",
  content: `When people operate under conditions of scarcity—whether time, money, or cognitive bandwidth—their decision-making fundamentally changes. This isn't just an academic observation; it has profound implications for how we design urban policies and services.

## The Psychology of Scarcity

Research in behavioral economics has shown that scarcity creates a "tunneling" effect. When you're worried about making rent, you focus intensely on that immediate problem, often at the expense of long-term planning. This isn't a character flaw—it's a predictable cognitive response to resource constraints.

In our fieldwork across Lagos, Accra, and Nairobi, we've observed this pattern repeatedly. A motorcycle taxi driver banned from certain routes doesn't just lose income—they lose the mental space to plan for their children's education or invest in their business.

## Policy Implications

Traditional policy design often assumes people have the time, information, and cognitive resources to navigate complex systems. But when you're operating under scarcity, even simple tasks become overwhelming.

Consider a subsidy program that requires multiple documents, office visits, and waiting periods. For someone juggling multiple informal jobs, the transaction costs may exceed the benefit. The policy "works" on paper but fails in practice.

## Designing for Reality

Better policy design starts with understanding these constraints:

1. **Reduce friction**: Make processes as simple as possible
2. **Respect time**: Minimize waiting and multiple visits
3. **Provide clear information**: Reduce cognitive load
4. **Build in flexibility**: Recognize that people's circumstances vary

## Moving Forward

The scarcity mindset isn't something to overcome—it's a reality to design around. When we build systems that work for people under constraint, we build systems that work better for everyone.

Our research continues to explore how urban policies can better account for the cognitive and practical realities of everyday decision-making. The goal isn't just better policy—it's policy that actually works for the people it's meant to serve.`,
  author: "Dr. Amina Okafor",
  date: "Jan 12, 2025",
  readTime: "6 min read",
  theme: "Policy & Governance",
  themeColor: "dignity",
  relatedContent: [
    { type: "Research", title: "Mobility Patterns and Livelihood Strategies in Lagos", href: "/research/1" },
    { type: "Podcast", title: "The Hidden Economics of Okada Bans", href: "/podcast/1" },
    { type: "Article", title: "The Value of Information in Education Choices", href: "/blog/5" },
  ],
}

function convertWordPressToBlog(post: WordPressPost): BlogData {
  const themes = extractTerms(post, "theme")

  return {
    id: post.id,
    title: post.title.rendered,
    excerpt: post.excerpt.rendered.replace(/<[^>]*>/g, ""),
    content: post.content.rendered,
    author: post.acf?.author || "ANSRd! Labs Team",
    date: new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    readTime: post.acf?.read_time || "5 min read",
    theme: themes[0] || "General",
    themeColor: themes[0]?.toLowerCase().replace(/\s+/g, "-") || "accent",
    relatedContent: post.acf?.related_content || [],
  }
}

export function BlogDetail({ id }: { id: string }) {
  const [article, setArticle] = useState<BlogData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadArticle() {
      try {
        setLoading(true)
        const posts = await fetchPosts("post", { include: [Number.parseInt(id)] })

        if (posts.length > 0) {
          const blogData = convertWordPressToBlog(posts[0])
          setArticle(blogData)
          console.log("[v0] Loaded blog post from WordPress:", blogData.title)
        } else {
          console.log("[v0] No blog post found, using fallback data")
          setArticle(fallbackData)
        }
      } catch (error) {
        console.error("[v0] Error loading blog post:", error)
        setArticle(fallbackData)
      } finally {
        setLoading(false)
      }
    }

    loadArticle()
  }, [id])

  if (loading || !article) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-accent" />
          <p className="mt-4 text-foreground-muted">Loading article...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-border bg-surface py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span
              className={`inline-block rounded-full bg-${article.themeColor} px-3 py-1 text-xs font-medium text-white`}
            >
              {article.theme}
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-foreground lg:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-xl leading-relaxed text-foreground-muted">{article.excerpt}</p>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-foreground-muted">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{article.readTime}</span>
              </div>
            </div>

            <div className="mt-6">
              <button className="flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-surface">
                <Share2 className="h-4 w-4" />
                Share Article
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div className="prose prose-invert prose-lg max-w-none">
                <div
                  className="leading-relaxed text-foreground-muted"
                  dangerouslySetInnerHTML={{
                    __html: article.content
                      .split("\n\n")
                      .map((para) => {
                        if (para.startsWith("## ")) {
                          return `<h2 class="font-serif text-2xl font-bold text-foreground mt-12 mb-4">${para.slice(3)}</h2>`
                        }
                        if (para.startsWith("1. ") || para.match(/^\d+\. /)) {
                          const items = para
                            .split("\n")
                            .map((item) => {
                              const match = item.match(/^\d+\.\s+\*\*(.+?)\*\*:\s+(.+)$/)
                              if (match) {
                                return `<li class="mb-2"><strong class="text-foreground">${match[1]}</strong>: ${match[2]}</li>`
                              }
                              return `<li class="mb-2">${item.replace(/^\d+\.\s+/, "")}</li>`
                            })
                            .join("")
                          return `<ol class="list-decimal list-inside space-y-2 my-6">${items}</ol>`
                        }
                        return `<p class="mb-6">${para}</p>`
                      })
                      .join(""),
                  }}
                />
              </div>
            </motion.article>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 space-y-6">
                {/* Author */}
                <div className="rounded-xl border border-border bg-surface p-6">
                  <h3 className="mb-3 font-serif text-lg font-semibold text-foreground">About the Author</h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">
                    {article.author} is a senior researcher at ANSRd! Labs, specializing in decision science and urban
                    policy.
                  </p>
                </div>

                {/* Related Content */}
                <div className="rounded-xl border border-border bg-surface p-6">
                  <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">Related Content</h3>
                  <div className="space-y-3">
                    {article.relatedContent.map((item, index) => (
                      <Link
                        key={index}
                        href={item.href}
                        className="flex items-center justify-between rounded-lg border border-border bg-background p-3 transition-all hover:border-accent hover:bg-surface-elevated"
                      >
                        <div>
                          <span className="text-xs text-foreground-subtle">{item.type}</span>
                          <h4 className="mt-0.5 text-sm font-medium leading-tight text-foreground">{item.title}</h4>
                        </div>
                        <ChevronRight className="h-4 w-4 flex-shrink-0 text-foreground-subtle" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </div>
  )
}
