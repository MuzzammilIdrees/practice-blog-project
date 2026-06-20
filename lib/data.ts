// lib/data.ts

// 1. Define the blueprint (interface) for a Blog post
export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
}

// 2. Create the hardcoded array of blogs
export const blogs: Blog[] = [
  {
    id: "1",
    title: "Understanding Next.js Routing",
    excerpt: "A quick guide to the App Router.",
    content: "Next.js uses file-based routing. Folders inside the app directory define your routes automatically without needing external libraries."
  },
  {
    id: "2",
    title: "Why Full-Stack is the Future",
    excerpt: "Bridging the gap between front-end and back-end.",
    content: "Being able to write your backend APIs and front-end UI in the same framework is a game changer for modern development."
  },
  {
    id: "3",
    title: "Mastering Dynamic Routes",
    excerpt: "How to handle thousands of pages dynamically.",
    content: "By using square brackets like [id], Next.js allows you to generate pages based on the URL, which is perfect for blogs and e-commerce."
  }
];