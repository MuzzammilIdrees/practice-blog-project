// app/page.tsx
import Link from 'next/link';
import { blogs } from '../lib/data';

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Latest Insights
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Catch up on the latest posts about Next.js and web development.
        </p>
      </div>

      {/* Grid of Blog Posts */}
      <div className="grid gap-6 md:grid-cols-2">
        {blogs.map((blog) => (
          <div 
            key={blog.id} 
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {blog.title}
            </h2>
            {/* We use flex-grow here so the "Read More" links align nicely at the bottom */}
            <p className="text-gray-600 mb-6 flex-grow">
              {blog.excerpt}
            </p>
            
            {/* Link to the dynamic route we will create next */}
            <Link 
              href={`/blogs/${blog.id}`} 
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors"
            >
              Read Full Post <span aria-hidden="true" className="ml-1">&rarr;</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}