"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Download,
  Share2,
  Clock,
  Calendar,
  ChevronRight,
  Tag,
  Loader2,
} from "lucide-react"
import { fetchPosts, extractFeaturedImage, extractTerms, type WordPressPost } from "@/lib/wordpress"

interface PodcastData {
  id: number
  title: string
  description: string
  duration: string
  theme: string
  themeColor: string
  image: string
  date: string
  audioUrl: string
  videoUrl?: string
  showNotes: string
  transcript: Array<{ time: string; text: string; seconds: number }>
  sources: Array<{ title: string; url: string }>
  relatedContent: Array<{ type: string; title: string; href: string }>
}

const fallbackData: PodcastData = {
  id: 1,
  title: "The Hidden Economics of Okada Bans",
  description: "Exploring how motorcycle taxi bans reshape urban mobility and livelihoods in Lagos.",
  duration: "42 min",
  theme: "Transport",
  themeColor: "transport",
  image: "/motorcycle-taxi-lagos-street.jpg",
  date: "Jan 15, 2025",
  audioUrl: "https://example.com/audio.mp3",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  showNotes:
    "In this episode, we dive deep into the economic ripple effects of Lagos's motorcycle taxi (okada) bans. Through interviews with riders, passengers, and policy experts, we explore how these regulations reshape daily life, income strategies, and urban mobility patterns.\n\nKey topics covered:\n• The history of okada regulation in Lagos\n• Economic impact on informal workers\n• Alternative mobility strategies\n• Policy implications and recommendations",
  transcript: [
    {
      time: "00:00",
      seconds: 0,
      text: "Welcome to ANSRd! Labs. Today we're exploring the hidden economics of okada bans in Lagos.",
    },
    {
      time: "00:15",
      seconds: 15,
      text: "Motorcycle taxis, known locally as okadas, have been a lifeline for millions of Lagosians for decades.",
    },
    {
      time: "00:30",
      seconds: 30,
      text: "But recent policy changes have dramatically reshaped the landscape of urban mobility.",
    },
    {
      time: "00:45",
      seconds: 45,
      text: "We spoke with riders, passengers, and policy experts to understand the real impact of these bans.",
    },
    {
      time: "01:00",
      seconds: 60,
      text: "What we found reveals a complex story of adaptation, resilience, and unintended consequences.",
    },
  ],
  sources: [
    { title: "Lagos State Transport Policy 2024", url: "#" },
    { title: "Informal Transport Workers Survey", url: "#" },
    { title: "Urban Mobility Research Brief", url: "/research/1" },
  ],
  relatedContent: [
    { type: "Research", title: "Mobility Patterns and Livelihood Strategies in Lagos", href: "/research/1" },
    { type: "Article", title: "The Affordances of Informal Transport", href: "/blog/2" },
    { type: "Episode", title: "The Psychology of Commuting", href: "/podcast/6" },
  ],
}

function convertWordPressToPodcast(post: WordPressPost): PodcastData {
  const themes = extractTerms(post, "theme")
  const series = extractTerms(post, "series")

  return {
    id: post.id,
    title: post.title.rendered,
    description: post.excerpt.rendered.replace(/<[^>]*>/g, ""),
    duration: post.acf?.duration || "45 min",
    theme: themes[0] || "General",
    themeColor: themes[0]?.toLowerCase().replace(/\s+/g, "-") || "accent",
    image: extractFeaturedImage(post) || "/placeholder.svg?height=800&width=800",
    date: new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    audioUrl: post.acf?.audio_url || "",
    videoUrl: post.acf?.video_url,
    showNotes: post.content.rendered.replace(/<[^>]*>/g, ""),
    transcript: post.acf?.transcript || [],
    sources: post.acf?.sources || [],
    relatedContent: post.acf?.related_content || [],
  }
}

export function PodcastDetail({ id }: { id: string }) {
  const [podcast, setPodcast] = useState<PodcastData | null>(null)
  const [loading, setLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [activeTab, setActiveTab] = useState<"notes" | "transcript" | "sources">("notes")
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    async function loadPodcast() {
      try {
        setLoading(true)
        const posts = await fetchPosts("podcast", { include: [Number.parseInt(id)] })

        if (posts.length > 0) {
          const podcastData = convertWordPressToPodcast(posts[0])
          setPodcast(podcastData)
          console.log("[v0] Loaded podcast from WordPress:", podcastData.title)
        } else {
          console.log("[v0] No podcast found, using fallback data")
          setPodcast(fallbackData)
        }
      } catch (error) {
        console.error("[v0] Error loading podcast:", error)
        setPodcast(fallbackData)
      } finally {
        setLoading(false)
      }
    }

    loadPodcast()
  }, [id])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
    }
  }, [])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(audioRef.current.currentTime + 15, duration)
    }
  }

  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(audioRef.current.currentTime - 15, 0)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number.parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number.parseFloat(e.target.value)
    setCurrentTime(newTime)
    if (audioRef.current) {
      audioRef.current.currentTime = newTime
    }
  }

  const seekToTranscript = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = seconds
      setCurrentTime(seconds)
      if (!isPlaying) {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  if (loading || !podcast) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-accent" />
          <p className="mt-4 text-foreground-muted">Loading episode...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden border-b border-border/50 bg-gradient-to-br from-accent/5 via-background to-background">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-border/50 shadow-2xl shadow-accent/10">
                <Image src={podcast.image || "/placeholder.svg"} alt={podcast.title} fill className="object-cover" />
              </div>

              <div className="rounded-2xl border border-border/50 bg-surface/80 p-6 backdrop-blur-xl">
                <audio ref={audioRef} src={podcast.audioUrl} />

                <div className="mb-6">
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={currentTime}
                    onChange={handleSeek}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-elevated accent-accent transition-all hover:h-3"
                  />
                  <div className="mt-3 flex justify-between text-sm font-medium text-foreground-subtle">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={skipBackward}
                      className="rounded-full p-3 transition-all hover:bg-surface-elevated hover:scale-110"
                      aria-label="Skip backward 15 seconds"
                    >
                      <SkipBack className="h-5 w-5" />
                    </button>
                    <button
                      onClick={togglePlay}
                      className="rounded-full bg-accent p-5 shadow-lg shadow-accent/25 transition-all hover:scale-110 hover:shadow-xl hover:shadow-accent/30"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6 text-white" />
                      ) : (
                        <Play className="h-6 w-6 fill-white text-white" />
                      )}
                    </button>
                    <button
                      onClick={skipForward}
                      className="rounded-full p-3 transition-all hover:bg-surface-elevated hover:scale-110"
                      aria-label="Skip forward 15 seconds"
                    >
                      <SkipForward className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <Volume2 className="h-5 w-5 text-foreground-subtle" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="h-2 w-24 cursor-pointer appearance-none rounded-full bg-surface-elevated accent-accent"
                      aria-label="Volume"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border/50 bg-surface/80 px-4 py-3 text-sm font-medium backdrop-blur-sm transition-all hover:border-accent/50 hover:bg-surface">
                  <Download className="h-4 w-4" />
                  Download
                </button>
                <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border/50 bg-surface/80 px-4 py-3 text-sm font-medium backdrop-blur-sm transition-all hover:border-accent/50 hover:bg-surface">
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <div className="mb-6 flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
                  <Tag className="h-4 w-4" />
                  {podcast.theme}
                </span>
                <span className="flex items-center gap-2 text-sm text-foreground-subtle">
                  <Clock className="h-4 w-4" />
                  {podcast.duration}
                </span>
                <span className="flex items-center gap-2 text-sm text-foreground-subtle">
                  <Calendar className="h-4 w-4" />
                  {podcast.date}
                </span>
              </div>

              <h1 className="font-serif text-4xl font-bold leading-tight text-foreground lg:text-5xl">
                {podcast.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-foreground-muted">{podcast.description}</p>

              {podcast.videoUrl && (
                <div className="mt-10">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground">
                    <Play className="h-4 w-4 text-accent" />
                    Watch Video
                  </h3>
                  <div className="aspect-video overflow-hidden rounded-2xl border border-border/50 shadow-xl">
                    <iframe
                      src={podcast.videoUrl}
                      title={podcast.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/50 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 flex gap-6 border-b border-border/50">
            <button
              onClick={() => setActiveTab("notes")}
              className={`pb-3 text-sm font-medium transition-colors ${
                activeTab === "notes"
                  ? "border-b-2 border-accent text-foreground"
                  : "text-foreground-muted hover:text-foreground"
              }`}
            >
              Show Notes
            </button>
            <button
              onClick={() => setActiveTab("transcript")}
              className={`pb-3 text-sm font-medium transition-colors ${
                activeTab === "transcript"
                  ? "border-b-2 border-accent text-foreground"
                  : "text-foreground-muted hover:text-foreground"
              }`}
            >
              Transcript
            </button>
            <button
              onClick={() => setActiveTab("sources")}
              className={`pb-3 text-sm font-medium transition-colors ${
                activeTab === "sources"
                  ? "border-b-2 border-accent text-foreground"
                  : "text-foreground-muted hover:text-foreground"
              }`}
            >
              Sources
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {activeTab === "notes" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="prose prose-invert max-w-none"
                >
                  <div className="whitespace-pre-line leading-relaxed text-foreground-muted">{podcast.showNotes}</div>
                </motion.div>
              )}

              {activeTab === "transcript" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {podcast.transcript.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => seekToTranscript(item.seconds)}
                      className="group flex w-full gap-4 rounded-lg border border-border/50 bg-surface/80 p-4 text-left transition-all hover:border-accent/50 hover:bg-surface"
                    >
                      <span className="font-mono text-sm text-accent">{item.time}</span>
                      <p className="flex-1 leading-relaxed text-foreground-muted group-hover:text-foreground">
                        {item.text}
                      </p>
                    </button>
                  ))}
                </motion.div>
              )}

              {activeTab === "sources" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  {podcast.sources.map((source, index) => (
                    <a
                      key={index}
                      href={source.url}
                      className="flex items-center justify-between rounded-lg border border-border/50 bg-surface/80 p-4 transition-all hover:border-accent/50 hover:bg-surface"
                    >
                      <span className="text-foreground">{source.title}</span>
                      <ChevronRight className="h-5 w-5 text-foreground-subtle" />
                    </a>
                  ))}
                </motion.div>
              )}
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Related Content</h3>
              <div className="space-y-3">
                {podcast.relatedContent.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="block rounded-lg border border-border/50 bg-surface/80 p-4 transition-all hover:border-accent/50 hover:bg-surface"
                  >
                    <span className="text-xs text-foreground-subtle">{item.type}</span>
                    <h4 className="mt-1 font-serif text-sm font-semibold leading-tight text-foreground">
                      {item.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
