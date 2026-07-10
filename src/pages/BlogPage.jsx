import React from 'react'
import Seo from '../components/Seo'
import { Link } from 'react-router-dom'

const blogPosts = [
  { id: 1, title: "CSCS Test Pass Rate 2026", slug: "cscs-test-pass-rate-2026", date: "May 17, 2026", excerpt: "Latest statistics on CSCS test pass rates and what they mean for you." },
  { id: 2, title: "How Long Does CSCS Test Take?", slug: "how-long-does-cscs-test-take", date: "May 17, 2026", excerpt: "Complete breakdown of CSCS test duration and time management tips." },
  { id: 3, title: "CSCS Test Cost 2026", slug: "cscs-test-cost-2026", date: "May 17, 2026", excerpt: "Updated pricing for CSCS tests and cards in 2026." },
  { id: 4, title: "What Happens If You Fail CSCS Test?", slug: "what-happens-if-you-fail-cscs-test", date: "May 17, 2026", excerpt: "Your options after failing and how to prepare for retake." },
  { id: 5, title: "CSCS Card Types Explained 2026", slug: "cscs-card-types-explained-2026", date: "May 17, 2026", excerpt: "Complete guide to all CSCS card colours and requirements." },
  { id: 6, title: "How to Pass CSCS Test First Time", slug: "how-to-pass-cscs-test-first-time", date: "March 8, 2026", excerpt: "Proven strategies to pass your CSCS test on first attempt." },
]

function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <Seo title="CSCS Test Blog | Tips, Guides & Updates for 2026" description="Guides and tips to help you pass your CSCS / CITB test first time: study strategies, syllabus updates, and card-type explainers." path="/blog" />
      <h1 className="text-4xl font-bold text-center mb-4">CSCS Blog</h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        Latest news, tips, and guides to help you pass your CSCS test
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <Link to={`/blog/${post.slug}`} key={post.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6">
            <div className="text-sm text-green-600 mb-2">{post.date}</div>
            <h2 className="text-xl font-bold mb-2 hover:text-green-600 transition">{post.title}</h2>
            <p className="text-gray-600">{post.excerpt}</p>
            <span className="inline-block mt-3 text-green-600 font-medium">Read more →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default BlogPage