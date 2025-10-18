"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { FileText, Clock, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { fetchAllResearch, extractFeaturedImageUrl, formatDate, getMethods, type ResearchNode } from "@/lib/wordpress"

const fallbackResearch = [
  {
    id: "1",
    title: "Understanding Informal Transport Networks in Lagos",
    slug: "informal-transport-networks-lagos",
    date: new Date().toISOString(),
    content: "A comprehensive study of how informal transport systems operate and serve millions of urban residents.",
    featuredImage: null,
    researches: {
      type: "Research Paper",
      author: "Dr. Amina Okafor",
      abstract:
        "This study examines the complex ecosystem of informal transport in Lagos, revealing how these systems provide essential mobility services to millions of residents.",
      pdfUpload: null,
      externalUrl: null,
      citation: "Okafor, A. (2024). Understanding Informal Transport Networks in Lagos. ANSRd! Labs.",
      keyFindings: "Informal transport serves 70% of daily commuters; Systems are highly adaptive to demand",
    },
    seriesTag: null,
    formats: null,
    methods: {
      nodes: [{ name: "Qualitative", slug: "qualitative" }],
    },
  },
  {
    id: "2",
    title: "Digital Trust and Mobile Money Adoption",
    slug: "digital-trust-mobile-money",
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Exploring the factors that influence trust in digital financial services across East African cities.",
    featuredImage: null,
    researches: {
      type: "Data Note",
      author: "Dr. James Mwangi",
      abstract:
        "An analysis of trust-building mechanisms in mobile money platforms and their impact on adoption rates.",
      pdfUpload: null,
      externalUrl: null,
      citation: "Mwangi, J. (2024). Digital Trust and Mobile Money Adoption. ANSRd! Labs.",
      keyFindings: "Personal recommendations increase adoption by 45%; Security features are the top concern",
    },
    seriesTag: null,
    formats: null,
    methods: {
      nodes: [{ name: "Quantitative", slug: "quantitative" }],
    },
  },
  {
    id: "3",
    title: "Food Security in Rapidly Growing Cities",
    slug: "food-security-growing-cities",
    date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Examining the challenges and innovations in urban food systems across Sub-Saharan Africa.",
    featuredImage: null,
    researches: {
      type: "Case Study",
      author: "Dr. Sarah Mensah",
      abstract:
        "This case study explores how urban residents navigate food security challenges and the role of informal markets.",
      pdfUpload: null,
      externalUrl: null,
      citation: "Mensah, S. (2024). Food Security in Rapidly Growing Cities. ANSRd! Labs.",
      keyFindings: "Informal markets provide 60% of urban food; Price volatility is the main challenge",
    },
    seriesTag: null,
    formats: null,
    methods: {
      nodes: [{ name: "Mixed Methods", slug: "mixed-methods" }],
    },
  },
]

export function LatestResearch() {
  const [research, setResearch] = useState<ResearchNode[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadResearch() {
      try {
        const data = await fetchAllResearch({ first: 3 })
        if (data && data.length > 0) {
          setResearch(data)
          console.log("[v0] Loaded research from GraphQL:", data.length)
        } else {
          console.log("[v0] No WordPress data, using fallback research")
          setResearch(fallbackResearch as ResearchNode[])
        }
      } catch (error) {
        console.error("[v0] Failed to load research:", error)
        setResearch(fallbackResearch as ResearchNode[])
      } finally {
        setLoading(false)
      }
    }
    loadResearch()
  }, [])

  if (loading) {
    return (
      <section className="border-b border-border/50 py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-10 w-64 rounded-xl bg-card/50" />
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-card/50" />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative border-b border-border/50 py-28 overflow-hidden bg-background">
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-[350px] h-[350px] bg-accent/3 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-5xl font-bold text-foreground">Latest Research</h2>
            <p className="mt-3 text-lg text-muted-foreground">Evidence-based insights</p>
          </motion.div>
          <Link
            href="/research"
            className="group hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent sm:flex"
          >
            View all research
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {research.map((paper, index) => {
            const imageUrl = extractFeaturedImageUrl(paper)
            const methods = getMethods(paper)
            const date = formatDate(paper.date)
            const abstract = paper.researches?.abstract || paper.content.replace(/<[^>]*>/g, "").substring(0, 150)

            return (
              <motion.article
                key={paper.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group cursor-pointer"
              >
                <Link href={`/research/${paper.slug}`}>
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-border/50 bg-card backdrop-blur-sm shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:border-accent/50 group-hover:-translate-y-1">
                    <Image
                      src={
                        imageUrl ||
                        "/placeholder.svg?height=400&width=600&query=research paper african city urban study" ||
                        "/placeholder.svg" ||
                        "/placeholder.svg"
                      }
                      alt={paper.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105 card-image-enhanced"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      {paper.researches?.type && (
                        <span className="inline-block rounded-full bg-accent/90 px-3 py-1.5 text-xs font-semibold text-white shadow-lg border border-white/20">
                          {paper.researches.type}
                        </span>
                      )}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-background/10 backdrop-blur-sm">
                      <div className="rounded-full bg-accent/90 p-5 shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <FileText className="h-7 w-7 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{date}</span>
                      {methods.length > 0 && (
                        <>
                          <span>•</span>
                          <span>{methods[0]}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-accent line-clamp-2">
                      {paper.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{abstract}</p>
                    {paper.researches?.author && (
                      <p className="mt-3 text-xs font-medium text-muted-foreground">By {paper.researches.author}</p>
                    )}
                  </div>
                </Link>
              </motion.article>
            )
          })}
        </div>

        <Link
          href="/research"
          className="mt-10 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent sm:hidden"
        >
          View all research
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
