import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Calendar, Tag, ArrowLeft, Share } from 'lucide-react';

interface BlogPost {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    tags: string[] | null;
    published_at: string;
}

interface Props {
    post: BlogPost;
    relatedPosts: BlogPost[];
    [key: string]: unknown;
}

export default function BlogShow({ post, relatedPosts }: Props) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.excerpt || 'Check out this career article',
                url: window.location.href,
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    return (
        <AppShell>
            <Head title={`${post.title} - JobsPundit.com Blog`} />
            
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Back Button */}
                    <div className="mb-6">
                        <Link href="/blog" className="inline-flex items-center text-gray-600 hover:text-gray-900">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Blog
                        </Link>
                    </div>

                    {/* Article Header */}
                    <article className="bg-white rounded-lg shadow-sm border">
                        <div className="p-8">
                            <div className="mb-6">
                                <div className="flex items-center text-sm text-gray-600 mb-4">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {formatDate(post.published_at)}
                                </div>
                                
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                                    {post.title}
                                </h1>
                                
                                {post.excerpt && (
                                    <p className="text-xl text-gray-600 leading-relaxed mb-6">
                                        {post.excerpt}
                                    </p>
                                )}

                                {/* Tags and Share */}
                                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t">
                                    <div className="flex flex-wrap gap-2">
                                        {post.tags && post.tags.map((tag) => (
                                            <Link
                                                key={tag}
                                                href={`/blog?tag=${tag}`}
                                                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors"
                                            >
                                                <Tag className="w-3 h-3 mr-1" />
                                                {tag.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                            </Link>
                                        ))}
                                    </div>
                                    
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handleShare}
                                    >
                                        <Share className="w-4 h-4 mr-2" />
                                        Share
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Article Content */}
                        <div className="px-8 pb-8">
                            <div 
                                className="prose prose-lg prose-gray max-w-none leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        </div>

                        {/* Article Footer */}
                        <div className="border-t px-8 py-6 bg-gray-50">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                <p className="text-sm text-gray-600">
                                    Found this article helpful? Share it with your network!
                                </p>
                                <div className="flex space-x-3">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handleShare}
                                    >
                                        <Share className="w-4 h-4 mr-2" />
                                        Share Article
                                    </Button>
                                    <Link href="/blog">
                                        <Button variant="outline" size="sm">
                                            Read More Articles
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <div className="mt-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Articles</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {relatedPosts.map((relatedPost) => (
                                    <Link
                                        key={relatedPost.id}
                                        href={`/blog/${relatedPost.slug}`}
                                        className="group block bg-white rounded-lg shadow-sm hover:shadow-md border hover:border-blue-200 transition-all duration-200"
                                    >
                                        <div className="p-6">
                                            <div className="flex items-center text-sm text-gray-600 mb-2">
                                                <Calendar className="w-4 h-4 mr-1" />
                                                {formatDate(relatedPost.published_at)}
                                            </div>
                                            
                                            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 mb-2 line-clamp-2">
                                                {relatedPost.title}
                                            </h3>
                                            
                                            {relatedPost.excerpt && (
                                                <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                                                    {relatedPost.excerpt}
                                                </p>
                                            )}
                                            
                                            <div className="text-blue-600 text-sm font-medium group-hover:underline">
                                                Read Article →
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}