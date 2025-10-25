import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { placeholderImages } from "@/lib/placeholder-images.json";
import postsData from "@/lib/blog/posts.json";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Calendar, User as UserIcon } from "lucide-react";

export function generateStaticParams() {
  return postsData.map((p) => ({ slug: p.slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = postsData.find((p) => p.slug === params.slug);
  if (!post) return notFound();
  const img = placeholderImages.find((p) => p.id === post.imageId);

  return (
    <article className="bg-background min-h-full">
      {/* Hero */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-10">
          <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>›</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>›</span>
            <span className="truncate max-w-[50ch]">{post.title}</span>
          </div>
          <h1 className="font-headline text-3xl md:text-5xl font-bold tracking-tight">{post.title}</h1>
          <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {format(new Date(post.date), 'PPP')}</span>
            <span className="flex items-center gap-1"><UserIcon className="h-4 w-4" /> {post.author.name}{post.author.org ? `, ${post.author.org}` : ''}</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            {post.category && <Badge variant="secondary">{post.category}</Badge>}
            {post.tags?.map((tg) => (
              <span key={tg} className="text-xs px-2 py-0.5 rounded-full bg-muted">#{tg}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {img && (
          <div className="relative h-72 w-full mb-8 rounded-md overflow-hidden">
            <Image src={img.imageUrl} alt={post.title} data-ai-hint={img.imageHint} fill className="object-cover" />
          </div>
        )}

        <div className="prose prose-neutral dark:prose-invert max-w-3xl">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
