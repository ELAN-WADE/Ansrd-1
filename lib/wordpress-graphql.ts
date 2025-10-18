const GRAPHQL_ENDPOINT = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL || `${process.env.NEXT_PUBLIC_WP_API_URL}/graphql`

// ============================================================================
// TypeScript Types matching the GraphQL schema
// ============================================================================

export interface ContentThemeNode {
  id: string
  name: string
  slug: string
}

export interface FeaturedImage {
  node: {
    sourceUrl: string
    altText: string
  }
}

export interface SeriesTag {
  nodes: Array<{
    name: string
    slug: string
  }>
}

export interface Format {
  nodes: Array<{
    name: string
    slug: string
  }>
}

export interface Method {
  nodes: Array<{
    name: string
    slug: string
  }>
}

// Post Types
export interface PostNode {
  id: string
  title: string
  slug: string
  date: string
  excerpt: string
  content: string
  featuredImage: FeaturedImage | null
  posts: {
    decksubtitle: string | null
    estimatedReadTime: string | null
    externalMirror: string | null
    reference: string | null
    pullQoutes: string | null
  } | null
  seriesTag: SeriesTag | null
  formats: Format | null
}

export interface EpisodeNode {
  id: string
  title: string
  slug: string
  date: string
  content: string
  featuredImage: FeaturedImage | null
  episodes: {
    episodeNumber: number | null
    duration: string | null
    audioUrl: string | null
  } | null
  seriesTag: SeriesTag | null
  formats: Format | null
}

export interface ResearchNode {
  id: string
  title: string
  slug: string
  date: string
  content: string
  featuredImage: FeaturedImage | null
  researches: {
    type: string | null
    author: string | null
    abstract: string | null
    pdfUpload: {
      node: {
        sourceUrl: string
      }
    } | null
    externalUrl: string | null
    citation: string | null
    keyFindings: string | null
  } | null
  seriesTag: SeriesTag | null
  formats: Format | null
  methods: Method | null
}

export interface PageInfo {
  hasNextPage: boolean
  endCursor: string | null
}

export interface ContentThemeResponse {
  contentThemes: {
    nodes: Array<{
      id: string
      name: string
      slug: string
      posts: {
        pageInfo: PageInfo
        nodes: PostNode[]
      }
      episodes: {
        pageInfo: PageInfo
        nodes: EpisodeNode[]
      }
      researches: {
        pageInfo: PageInfo
        nodes: ResearchNode[]
      }
    }>
  }
}

// ============================================================================
// GraphQL Query
// ============================================================================

const GET_CONTENT_THEMES_QUERY = `
  query GetContentThemes($slug: [String], $search: String, $first: Int, $after: String) {
    contentThemes(where: { slug: $slug }) {
      nodes {
        id
        name
        slug
        posts(where: { search: $search }, first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            id
            title
            slug
            date
            excerpt
            content
            featuredImage {
              node {
                sourceUrl
                altText
              }
            }
            posts {
              decksubtitle
              estimatedReadTime
              externalMirror
              reference
              pullQoutes
            }
            seriesTag {
              nodes {
                name
                slug
              }
            }
            formats {
              nodes {
                name
                slug
              }
            }
          }
        }
        episodes(where: { search: $search }, first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            id
            title
            slug
            date
            content
            featuredImage {
              node {
                sourceUrl
                altText
              }
            }
            episodes {
              episodeNumber
              duration
              audioUrl
            }
            seriesTag {
              nodes {
                name
                slug
              }
            }
            formats {
              nodes {
                name
                slug
              }
            }
          }
        }
        researches(where: { search: $search }, first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            id
            title
            slug
            date
            content
            featuredImage {
              node {
                sourceUrl
                altText
              }
            }
            researches {
              type
              author
              abstract
              pdfUpload {
                node {
                  sourceUrl
                }
              }
              externalUrl
              citation
              keyFindings
            }
            seriesTag {
              nodes {
                name
                slug
              }
            }
            formats {
              nodes {
                name
                slug
              }
            }
            methods {
              nodes {
                name
                slug
              }
            }
          }
        }
      }
    }
  }
`

// ============================================================================
// Core Fetch Function
// ============================================================================

export async function fetchGraphQL<T>(query: string, variables?: Record<string, any>): Promise<T | null> {
  if (!GRAPHQL_ENDPOINT || GRAPHQL_ENDPOINT.includes("your-wordpress-site.com")) {
    console.log("[v0] WordPress GraphQL endpoint not configured")
    return null
  }

  try {
    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      next: { revalidate: 300 }, // Revalidate every 5 minutes
    })

    if (!response.ok) {
      console.error(`[v0] GraphQL request failed: ${response.status} ${response.statusText}`)
      return null
    }

    const json = await response.json()

    if (json.errors) {
      console.error("[v0] GraphQL errors:", json.errors)
      return null
    }

    console.log("[v0] GraphQL query successful")
    return json.data as T
  } catch (error) {
    console.error("[v0] GraphQL fetch error:", error)
    return null
  }
}

// ============================================================================
// Content Fetching Functions
// ============================================================================

export interface FetchContentParams {
  slug?: string[]
  search?: string
  first?: number
  after?: string
}

export async function fetchContentByTheme(params: FetchContentParams = {}) {
  const { slug, search, first = 10, after } = params

  const data = await fetchGraphQL<ContentThemeResponse>(GET_CONTENT_THEMES_QUERY, {
    slug,
    search,
    first,
    after,
  })

  return data?.contentThemes.nodes || []
}

export async function fetchAllPosts(params: Omit<FetchContentParams, "slug"> = {}) {
  const data = await fetchContentByTheme(params)
  return data.flatMap((theme) => theme.posts.nodes)
}

export async function fetchAllEpisodes(params: Omit<FetchContentParams, "slug"> = {}) {
  const data = await fetchContentByTheme(params)
  return data.flatMap((theme) => theme.episodes.nodes)
}

export async function fetchAllResearch(params: Omit<FetchContentParams, "slug"> = {}) {
  const data = await fetchContentByTheme(params)
  return data.flatMap((theme) => theme.researches.nodes)
}

export async function fetchPostsByTheme(themeSlug: string, params: Omit<FetchContentParams, "slug"> = {}) {
  const data = await fetchContentByTheme({ ...params, slug: [themeSlug] })
  return data[0]?.posts.nodes || []
}

export async function fetchEpisodesByTheme(themeSlug: string, params: Omit<FetchContentParams, "slug"> = {}) {
  const data = await fetchContentByTheme({ ...params, slug: [themeSlug] })
  return data[0]?.episodes.nodes || []
}

export async function fetchResearchByTheme(themeSlug: string, params: Omit<FetchContentParams, "slug"> = {}) {
  const data = await fetchContentByTheme({ ...params, slug: [themeSlug] })
  return data[0]?.researches.nodes || []
}

// ============================================================================
// Single Item Fetching
// ============================================================================

export async function fetchPostBySlugGraphQL(slug: string): Promise<PostNode | null> {
  const posts = await fetchAllPosts({ first: 100 })
  return posts.find((post) => post.slug === slug) || null
}

export async function fetchEpisodeBySlugGraphQL(slug: string): Promise<EpisodeNode | null> {
  const episodes = await fetchAllEpisodes({ first: 100 })
  return episodes.find((episode) => episode.slug === slug) || null
}

export async function fetchResearchBySlugGraphQL(slug: string): Promise<ResearchNode | null> {
  const research = await fetchAllResearch({ first: 100 })
  return research.find((item) => item.slug === slug) || null
}

// ============================================================================
// Helper Functions
// ============================================================================

export function extractFeaturedImageUrl(item: PostNode | EpisodeNode | ResearchNode): string | null {
  return item.featuredImage?.node.sourceUrl || null
}

export function extractFeaturedImageAlt(item: PostNode | EpisodeNode | ResearchNode): string {
  return item.featuredImage?.node.altText || item.title
}

export function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim()
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function getSeriesTags(item: PostNode | EpisodeNode | ResearchNode): string[] {
  return item.seriesTag?.nodes.map((tag) => tag.name) || []
}

export function getFormats(item: PostNode | EpisodeNode | ResearchNode): string[] {
  return item.formats?.nodes.map((format) => format.name) || []
}

export function getMethods(item: ResearchNode): string[] {
  return item.methods?.nodes.map((method) => method.name) || []
}
