import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User as UserIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { placeholderImages } from "@/lib/placeholder-images.json";
import postsData from "@/lib/blog/posts.json";
import { format } from "date-fns";

type Post = typeof postsData[number];

const PAGE_SIZE = 6;

export default async function BlogPage({ searchParams }: { searchParams?: Promise<{ page?: string; category?: string; tag?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp?.page ?? 1));
  const selectedCategory = sp?.category ?? "";
  const selectedTag = sp?.tag ?? "";

  const categories = Array.from(new Set(postsData.map(p => p.category ?? 'General')));
  const tags = Array.from(new Set(postsData.flatMap(p => p.tags ?? [])));

  const filtered = postsData.filter(p => {
    const catOk = !selectedCategory || p.category === selectedCategory;
    const tagOk = !selectedTag || (p.tags?.includes(selectedTag));
    return catOk && tagOk;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const current = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="bg-background min-h-full">
      {/* Hero/Breadcrumb */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-10">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Blog</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">Insights on CAT, IPMAT, CLAT, study tips, and more from mentors and toppers.</p>
          <div className="mt-3 text-sm text-muted-foreground flex items-center gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>›</span>
            <span>Blog</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Filters */}
        <div className="mb-8 space-y-3">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            <Link href={`/blog${selectedTag ? `?tag=${selectedTag}` : ''}`} className={`px-3 py-1 rounded-full border ${!selectedCategory ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted'}`}>All</Link>
            {categories.map((c) => {
              const qp = new URLSearchParams();
              qp.set('category', c);
              if (selectedTag) qp.set('tag', selectedTag);
              return (
                <Link key={c} href={`/blog?${qp.toString()}`} className={`px-3 py-1 rounded-full border ${selectedCategory === c ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted'}`}>{c}</Link>
              );
            })}
          </div>
          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground mr-2">Tags:</span>
              <Link href={`/blog${selectedCategory ? `?category=${selectedCategory}` : ''}`} className={`px-3 py-1 rounded-full border text-sm ${!selectedTag ? 'bg-secondary' : 'hover:bg-muted'}`}>All</Link>
              {tags.map((t) => {
                const qp = new URLSearchParams();
                if (selectedCategory) qp.set('category', selectedCategory);
                qp.set('tag', t);
                const active = selectedTag === t;
                return (
                  <Link key={t} href={`/blog?${qp.toString()}`} className={`px-3 py-1 rounded-full border text-sm ${active ? 'bg-secondary' : 'hover:bg-muted'}`}>#{t}</Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {current.map((post) => {
            const img = placeholderImages.find((p) => p.id === post.imageId);
            return (
              <Card key={post.id} className="flex flex-col shadow-sm hover:shadow-lg transition-shadow">
                {img && (
                  <div className="relative h-56 w-full">
                    <Image src={img.imageUrl} alt={post.title} data-ai-hint={img.imageHint} fill className="object-cover" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {format(new Date(post.date), 'PPP')}</span>
                    <span className="flex items-center gap-1"><UserIcon className="h-3.5 w-3.5" /> {post.author.name}{post.author.org ? `, ${post.author.org}` : ''}</span>
                  </div>
                  <CardTitle className="font-headline text-lg mt-2 line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
                  {post.tags && post.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {post.tags.map((tg) => (
                        <span key={tg} className="text-xs px-2 py-0.5 rounded-full bg-muted">#{tg}</span>
                      ))}
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button asChild variant="ghost" className="px-0"> 
                    <Link href={`/blog/${post.slug}`}>Explore More</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <Button asChild variant="outline" disabled={page <= 1}>
              <Link href={`/blog?page=${page - 1}`}><ChevronLeft className="h-4 w-4" /></Link>
            </Button>
            {Array.from({ length: totalPages }).map((_, i) => {
              const n = i + 1;
              const isActive = n === page;
              const qp = new URLSearchParams();
              qp.set('page', String(n));
              if (selectedCategory) qp.set('category', selectedCategory);
              if (selectedTag) qp.set('tag', selectedTag);
              return (
                <Button key={n} asChild variant={isActive ? 'default' : 'outline'}>
                  <Link href={`/blog?${qp.toString()}`}>{n}</Link>
                </Button>
              );
            })}
            <Button asChild variant="outline" disabled={page >= totalPages}>
              <Link href={`/blog?${(() => { const qp = new URLSearchParams(); qp.set('page', String(page+1)); if (selectedCategory) qp.set('category', selectedCategory); if (selectedTag) qp.set('tag', selectedTag); return qp.toString(); })()}`}><ChevronRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
