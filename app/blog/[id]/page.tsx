import { BlogDetail } from "@/components/blog-detail"
import { Footer } from "@/components/footer"

export default function BlogDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="bg-background">
      <BlogDetail id={params.id} />
      <Footer />
    </div>
  )
}
