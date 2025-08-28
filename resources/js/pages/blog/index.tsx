import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar, Tag, ArrowLeft } from 'lucide-react';

interface BlogPost {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    tags: string[] | null;
    published_at: string;
}

interface PaginatedPosts {
    data: BlogPost[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Filters {
    search?: string;
    tag?: string;
}

interface Props {
    posts: PaginatedPosts;
    tags: string[];
    filters: Filters;
    [key: string]: unknown;
}

export default function BlogIndex({ posts, tags, filters }: Props) {
    const [searchTerm, setSearchTerm] = React.useState(filters.search || '');
    const [selectedTag, setSelectedTag] = React.useState(filters.tag || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchTerm) params.set('search', searchTerm);
        if (selectedTag) params.set('tag', selectedTag);
        
        router.get(`/blog?${params.toString()}`);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedTag('');
        router.get('/blog');
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <AppShell>
            <Head title="Career Blog - JobsPundit.com" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Career Blog 📖</h1>
                                <p className="text-gray-600 mt-2">
                                    Tips, insights, and advice to accelerate your career
                                </p>
                            </div>
                            <Link href="/">
                                <Button variant="outline">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Home
                                </Button>
                            </Link>
                        </div>

                        {/* Search and Filters */}
                        <form onSubmit={handleSearch} className="bg-white rounded-lg border p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                                <div className="lg:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Search Articles
                                    </label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input
                                            type="text"
                                            placeholder="Search blog posts..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Filter by Tag
                                    </label>
                                    <select
                                        value={selectedTag}
                                        onChange={(e) => setSelectedTag(e.target.value)}
                                        className="w-full h-9 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    >
                                        <option value="">All Tags</option>
                                        {tags.map((tag) => (
                                            <option key={tag} value={tag}>
                                                {tag.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button type="submit">
                                    <Search className="w-4 h-4 mr-2" />
                                    Search
                                </Button>
                                <Button type="button" variant="outline" onClick={clearFilters}>
                                    Clear Filters
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Blog Posts */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {posts.data.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {posts.data.map((post) => (
                                    <Link
                                        key={post.id}
                                        href={`/blog/${post.slug}`}
                                        className="group block bg-white rounded-lg shadow-sm hover:shadow-md border hover:border-blue-200 transition-all duration-200 overflow-hidden"
                                    >
                                        <div className="p-6">
                                            <div className="flex items-center text-sm text-gray-600 mb-3">
                                                <Calendar className="w-4 h-4 mr-1" />
                                                {formatDate(post.published_at)}
                                            </div>
                                            
                                            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 mb-3 line-clamp-2">
                                                {post.title}
                                            </h3>
                                            
                                            {post.excerpt && (
                                                <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                                                    {post.excerpt}
                                                </p>
                                            )}
                                            
                                            {post.tags && post.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {post.tags.slice(0, 3).map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                                                        >
                                                            <Tag className="w-3 h-3 mr-1" />
                                                            {tag.replace('-', ' ')}
                                                        </span>
                                                    ))}
                                                    {post.tags.length > 3 && (
                                                        <span className="text-xs text-gray-500">
                                                            +{post.tags.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                            
                                            <div className="text-blue-600 text-sm font-medium group-hover:underline">
                                                Read Article →
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            {posts.last_page > 1 && (
                                <div className="mt-12 flex justify-center">
                                    <nav className="flex items-center space-x-2">
                                        {posts.links.map((link, index) => (
                                            <div key={index}>
                                                {link.url ? (
                                                    <Link
                                                        href={link.url}
                                                        className={`px-3 py-2 rounded-md text-sm font-medium ${
                                                            link.active
                                                                ? 'bg-blue-600 text-white'
                                                                : 'bg-white text-gray-700 hover:bg-gray-50 border'
                                                        }`}
                                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                                    />
                                                ) : (
                                                    <span
                                                        className="px-3 py-2 rounded-md text-sm font-medium text-gray-400 cursor-not-allowed"
                                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </nav>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-16">
                            <div className="text-6xl mb-4">📝</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
                            <p className="text-gray-600 mb-6">Try adjusting your search criteria or clear the filters.</p>
                            <Button onClick={clearFilters}>Clear Filters</Button>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}