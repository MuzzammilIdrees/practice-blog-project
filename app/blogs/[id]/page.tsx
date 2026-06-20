// app/blogs/[id]/page.tsx
import { blogs } from '../../../lib/data';
import { notFound } from 'next/navigation';

// Define the expected structure of the Next.js 15 params promise
interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BlogPost({ params }: PageProps) {
  // 1. Await the params promise to get the dynamic ID from the URL
  const { id } = await params;

  // 2. Find the matching blog in our hardcoded data array
  const blog = blogs.find((b) => b.id === id);

  // 3. If the user types a random URL (like /blogs/999), show a 404 page
  if (!blog) {
    notFound();
  }

  // 4. Render the specific blog content
  return (
    <article className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100 mt-6">
      <header className="mb-8 border-b border-gray-100 pb-6">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          {blog.title}
        </h1>
        <p className="text-xl text-gray-500 font-medium">
          {blog.excerpt}
        </p>
      </header>
      
      <div className="prose prose-lg text-gray-700 leading-relaxed">
        <p>{blog.content}</p>
      </div>
    </article>
  );
}