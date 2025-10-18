import { NextResponse } from "next/server"
import { fetchStats } from "@/lib/wordpress"

export async function GET() {
  try {
    const stats = await fetchStats()
    return NextResponse.json(stats)
  } catch (error) {
    console.error("Error fetching stats:", error)
    // Return fallback stats if WordPress API fails
    return NextResponse.json({
      episodes: 50,
      research: 30,
      caseStudies: 15,
    })
  }
}

export const revalidate = 300 // Revalidate every 5 minutes
