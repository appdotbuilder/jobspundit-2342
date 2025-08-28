import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Briefcase } from 'lucide-react';

interface JobListing {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string;
    salary_range: string | null;
    created_at: string;
    job_category: {
        name: string;
        icon: string;
    };
}

interface JobCategory {
    id: number;
    name: string;
    slug: string;
    icon: string;
    description: string;
    job_listings_count: number;
}

interface BlogPost {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    published_at: string;
}

interface Stats {
    totalJobs: number;
    totalCompanies: number;
    totalCategories: number;
}

interface Props {
    featuredJobs: JobListing[];
    categories: JobCategory[];
    latestPosts: BlogPost[];
    stats: Stats;
    [key: string]: unknown;
}

export default function Welcome({ featuredJobs, categories, latestPosts, stats }: Props) {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [location, setLocation] = React.useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchTerm) params.set('search', searchTerm);
        if (location) params.set('location', location);
        
        router.get(`/jobs?${params.toString()}`);
    };

    return (
        <>
            <Head title="JobsPundit.com - Find Your Dream Job">
                <meta name="description" content="Discover thousands of job opportunities across various industries. Search by location, category, and find your perfect match." />
            </Head>
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
                {/* Header */}
                <header className="bg-white shadow-sm border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-4">
                            <div className="flex items-center space-x-2">
                                <Briefcase className="h-8 w-8 text-blue-600" />
                                <h1 className="text-2xl font-bold text-gray-900">JobsPundit.com</h1>
                            </div>
                            <nav className="hidden md:flex items-center space-x-8">
                                <Link href="/jobs" className="text-gray-700 hover:text-blue-600 font-medium">Jobs</Link>
                                <Link href="/blog" className="text-gray-700 hover:text-blue-600 font-medium">Blog</Link>
                                <Link href="/tools" className="text-gray-700 hover:text-blue-600 font-medium">Tools</Link>
                                <div className="flex items-center space-x-3">
                                    <Link href={route('login')} className="text-gray-700 hover:text-blue-600 font-medium">
                                        Login
                                    </Link>
                                    <Link href={route('register')}>
                                        <Button>Sign Up</Button>
                                    </Link>
                                </div>
                            </nav>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Find Your Dream Job 🚀
                        </h2>
                        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                            Discover thousands of job opportunities from top companies. Search by location, 
                            category, and find the perfect match for your career goals.
                        </p>

                        {/* Search Form */}
                        <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
                            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col md:flex-row gap-4 items-end">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Job Title or Keywords
                                    </label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <Input
                                            type="text"
                                            placeholder="e.g. Software Engineer, Product Manager"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10 h-12"
                                        />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Location
                                    </label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <Input
                                            type="text"
                                            placeholder="e.g. New York, Remote"
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                            className="pl-10 h-12"
                                        />
                                    </div>
                                </div>
                                <Button type="submit" size="lg" className="h-12 px-8">
                                    Search Jobs
                                </Button>
                            </div>
                        </form>

                        {/* Stats */}
                        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600">{stats.totalJobs.toLocaleString()}+</div>
                                <div className="text-gray-600">Active Jobs</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-purple-600">{stats.totalCompanies.toLocaleString()}+</div>
                                <div className="text-gray-600">Companies</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">{stats.totalCategories}+</div>
                                <div className="text-gray-600">Job Categories</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Job Categories */}
                <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category 📂</h3>
                            <p className="text-lg text-gray-600">Explore opportunities in your field of interest</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {categories.map((category) => (
                                <Link
                                    key={category.id}
                                    href={`/jobs?category=${category.id}`}
                                    className="group bg-gray-50 hover:bg-blue-50 rounded-xl p-6 transition-all duration-200 hover:shadow-lg border hover:border-blue-200"
                                >
                                    <div className="text-3xl mb-3">{category.icon}</div>
                                    <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
                                        {category.name}
                                    </h4>
                                    <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                                    <div className="text-sm font-medium text-blue-600">
                                        {category.job_listings_count} jobs available
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Featured Jobs */}
                <section className="py-16 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-bold text-gray-900 mb-4">Featured Jobs ⭐</h3>
                            <p className="text-lg text-gray-600">Hand-picked opportunities from top employers</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {featuredJobs.map((job) => (
                                <Link
                                    key={job.id}
                                    href={`/jobs/${job.id}`}
                                    className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 p-6 border hover:border-blue-200"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="text-2xl">{job.job_category.icon}</div>
                                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                            {job.type}
                                        </span>
                                    </div>
                                    
                                    <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
                                        {job.title}
                                    </h4>
                                    <p className="text-gray-600 mb-2">{job.company}</p>
                                    <div className="flex items-center text-sm text-gray-500 mb-3">
                                        <MapPin className="h-4 w-4 mr-1" />
                                        {job.location}
                                    </div>
                                    {job.salary_range && (
                                        <div className="text-sm font-medium text-green-600">
                                            {job.salary_range}
                                        </div>
                                    )}
                                </Link>
                            ))}
                        </div>
                        
                        <div className="text-center mt-10">
                            <Link href="/jobs">
                                <Button size="lg">View All Jobs</Button>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Tools Section */}
                <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-bold text-gray-900 mb-4">Career Tools 🛠️</h3>
                            <p className="text-lg text-gray-600">Everything you need to land your dream job</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <Link
                                href="/tools/resume-builder"
                                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 p-8 text-center border hover:border-purple-200"
                            >
                                <div className="text-4xl mb-4">📄</div>
                                <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600">
                                    Resume Builder
                                </h4>
                                <p className="text-gray-600">Create a professional resume that stands out to employers</p>
                            </Link>
                            
                            <Link
                                href="/tools/cover-letter"
                                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 p-8 text-center border hover:border-green-200"
                            >
                                <div className="text-4xl mb-4">✉️</div>
                                <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-green-600">
                                    Cover Letter Generator
                                </h4>
                                <p className="text-gray-600">Write compelling cover letters tailored to each job application</p>
                            </Link>
                            
                            <Link
                                href="/tools/dp-maker"
                                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 p-8 text-center border hover:border-blue-200"
                            >
                                <div className="text-4xl mb-4">🖼️</div>
                                <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600">
                                    Professional DP Maker
                                </h4>
                                <p className="text-gray-600">Create professional profile pictures for your LinkedIn and resume</p>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Latest Blog Posts */}
                {latestPosts.length > 0 && (
                    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                        <div className="max-w-7xl mx-auto">
                            <div className="text-center mb-12">
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">Career Insights 💡</h3>
                                <p className="text-lg text-gray-600">Tips and advice to boost your career</p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {latestPosts.map((post) => (
                                    <Link
                                        key={post.id}
                                        href={`/blog/${post.slug}`}
                                        className="group block"
                                    >
                                        <article className="bg-gray-50 hover:bg-gray-100 rounded-xl p-6 transition-all duration-200 hover:shadow-md">
                                            <h4 className="font-semibold text-gray-900 mb-3 group-hover:text-blue-600 line-clamp-2">
                                                {post.title}
                                            </h4>
                                            {post.excerpt && (
                                                <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                                                    {post.excerpt}
                                                </p>
                                            )}
                                            <div className="text-xs text-gray-500">
                                                {new Date(post.published_at).toLocaleDateString()}
                                            </div>
                                        </article>
                                    </Link>
                                ))}
                            </div>
                            
                            <div className="text-center mt-10">
                                <Link href="/blog">
                                    <Button variant="outline" size="lg">Read More Articles</Button>
                                </Link>
                            </div>
                        </div>
                    </section>
                )}

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div>
                                <div className="flex items-center space-x-2 mb-4">
                                    <Briefcase className="h-6 w-6" />
                                    <span className="text-lg font-bold">JobsPundit.com</span>
                                </div>
                                <p className="text-gray-400">
                                    Your trusted partner in finding the perfect job match.
                                </p>
                            </div>
                            <div>
                                <h5 className="font-semibold mb-4">Job Seekers</h5>
                                <ul className="space-y-2 text-gray-400">
                                    <li><Link href="/jobs" className="hover:text-white">Browse Jobs</Link></li>
                                    <li><Link href="/tools" className="hover:text-white">Career Tools</Link></li>
                                    <li><Link href="/blog" className="hover:text-white">Career Advice</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold mb-4">Resources</h5>
                                <ul className="space-y-2 text-gray-400">
                                    <li><Link href="/tools/resume-builder" className="hover:text-white">Resume Builder</Link></li>
                                    <li><Link href="/tools/cover-letter" className="hover:text-white">Cover Letter</Link></li>
                                    <li><Link href="/tools/dp-maker" className="hover:text-white">DP Maker</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold mb-4">Company</h5>
                                <ul className="space-y-2 text-gray-400">
                                    <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
                                    <li><a href="#" className="hover:text-white">About Us</a></li>
                                    <li><a href="#" className="hover:text-white">Contact</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                            <p>&copy; 2024 JobsPundit.com. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}