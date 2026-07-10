import React from 'react'
import { useParams, Link } from 'react-router-dom'

function BlogPostPage() {
  const { slug } = useParams()

  const posts = {
    "cscs-test-pass-rate-2026": { title: "CSCS Test Pass Rate 2026", content: "The CSCS test pass rate for 2026 shows that candidates who take at least 5 mock tests before the real exam have an 85% higher chance of passing first time. Practice regularly, focus on weak topics, and take timed mock tests to improve your chances." },
    "how-long-does-cscs-test-take": { title: "How Long Does CSCS Test Take?", content: "The CSCS test takes 45 minutes to complete 50 multiple choice questions. That's approximately 54 seconds per question. Time management is crucial - don't spend too long on any single question." },
    "cscs-test-cost-2026": { title: "CSCS Test Cost 2026", content: "The CITB HS&E test costs approximately £23.50 to book. Retakes cost the same amount. Our premium plans start from £2.99/week to help you prepare and pass first time, saving you money on retakes." },
    "what-happens-if-you-fail-cscs-test": { title: "What Happens If You Fail CSCS Test?", content: "If you fail the CSCS test, you'll need to pay another £23.50 to retake it. There's no limit on how many times you can retake, but you must wait 48 hours between attempts. Use our mock tests to ensure you're fully prepared before booking." },
    "cscs-card-types-explained-2026": { title: "CSCS Card Types Explained 2026", content: "CSCS offers different card colours for different roles: Green (Labourer), Blue (Skilled Worker), Gold (Supervisor), Black (Manager), and White (Professionals). Each requires passing the relevant CITB test and meeting specific qualification requirements." },
    "how-to-pass-cscs-test-first-time": { title: "How to Pass CSCS Test First Time", content: "Practice regularly with mock tests, focus on your weak areas, take timed tests to simulate exam conditions, review AI explanations for every wrong answer, and track your pass probability. Aim for 90%+ consistently before booking the real exam." }
  }

  const post = posts[slug]

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Post not found</h1>
        <Link to="/blog" className="text-green-600">← Back to blog</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <Link to="/blog" className="text-green-600 hover:underline mb-4 inline-block">← Back to blog</Link>
      <article className="bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6">{post.title}</h1>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed">{post.content}</p>
          <div className="mt-8 p-4 bg-green-50 rounded-lg">
            <h3 className="font-bold text-green-800 mb-2">Ready to practice?</h3>
            <p className="mb-3">Take our free CSCS mock test to prepare for your exam.</p>
            <Link to="/mock-test" className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">Start Free Mock Test →</Link>
          </div>
        </div>
      </article>
    </div>
  )
}

export default BlogPostPage