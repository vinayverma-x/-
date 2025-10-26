import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blog-posts';
import BlogDetailHero from '@/components/blog-detail-hero';
import BlogDetailContent from '@/components/blog-detail-content';

export async function generateStaticParams() {
  return blogPosts.map(post => ({
    slug: post.slug,
  }));
}

interface BlogDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <BlogDetailHero
        title={post.title}
        date={post.date}
        author={post.author}
      />
      <BlogDetailContent content={post.content} />
    </>
  );
}
