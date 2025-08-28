import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Filter, Briefcase, Clock, Building } from 'lucide-react';

interface JobListing {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string;
    salary_range: string | null;
    description: string;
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
}

interface PaginatedJobs {
    data: JobListing[];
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
    location?: string;
    category?: string;
    type?: string;
}

interface Props {
    jobs: PaginatedJobs;
    categories: JobCategory[];
    filters: Filters;
    [key: string]: unknown;
}

export default function JobsIndex({ jobs, categories, filters }: Props) {
    const [searchTerm, setSearchTerm] = React.useState(filters.search || '');
    const [location, setLocation] = React.useState(filters.location || '');
    const [selectedCategory, setSelectedCategory] = React.useState(filters.category || '');
    const [selectedType, setSelectedType] = React.useState(filters.type || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchTerm) params.set('search', searchTerm);
        if (location) params.set('location', location);
        if (selectedCategory) params.set('category', selectedCategory);
        if (selectedType) params.set('type', selectedType);
        
        router.get(`/jobs?${params.toString()}`);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setLocation('');
        setSelectedCategory('');
        setSelectedType('');
        router.get('/jobs');
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return 'Today';
        if (diffDays === 2) return 'Yesterday';
        if (diffDays <= 7) return `${diffDays - 1} days ago`;
        return date.toLocaleDateString();
    };

    const jobTypes = [
        { value: 'full-time', label: 'Full Time' },
        { value: 'part-time', label: 'Part Time' },
        { value: 'contract', label: 'Contract' },
        { value: 'internship', label: 'Internship' },
        { value: 'remote', label: 'Remote' },
    ];

    return (
        <AppShell>
            <Head title="Jobs - JobsPundit.com" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Find Jobs 🔍</h1>
                                <p className="text-gray-600 mt-2">
                                    {jobs.total.toLocaleString()} jobs available
                                </p>
                            </div>
                            <Link href="/">
                                <Button variant="outline">
                                    <Briefcase className="w-4 h-4 mr-2" />
                                    Back to Home
                                </Button>
                            </Link>
                        </div>

                        {/* Search and Filters */}
                        <form onSubmit={handleSearch} className="bg-white rounded-lg border p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
                                <div className="lg:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Job Title or Keywords
                                    </label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input
                                            type="text"
                                            placeholder="e.g. Software Engineer"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Location
                                    </label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input
                                            type="text"
                                            placeholder="e.g. New York"
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        className="w-full h-9 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    >
                                        <option value="">All Categories</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.icon} {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Job Type
                                    </label>
                                    <select
                                        value={selectedType}
                                        onChange={(e) => setSelectedType(e.target.value)}
                                        className="w-full h-9 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    >
                                        <option value="">All Types</option>
                                        {jobTypes.map((type) => (
                                            <option key={type.value} value={type.value}>
                                                {type.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button type="submit" className="flex-1 sm:flex-none">
                                    <Search className="w-4 h-4 mr-2" />
                                    Search Jobs
                                </Button>
                                <Button type="button" variant="outline" onClick={clearFilters}>
                                    <Filter className="w-4 h-4 mr-2" />
                                    Clear Filters
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Job Listings */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {jobs.data.length > 0 ? (
                        <div className="space-y-4">
                            {jobs.data.map((job) => (
                                <Link
                                    key={job.id}
                                    href={`/jobs/${job.id}`}
                                    className="group block bg-white rounded-lg shadow-sm hover:shadow-md border hover:border-blue-200 transition-all duration-200"
                                >
                                    <div className="p-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center mb-2">
                                                    <span className="text-2xl mr-3">{job.job_category.icon}</span>
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 truncate">
                                                            {job.title}
                                                        </h3>
                                                        <div className="flex items-center text-gray-600 mt-1">
                                                            <Building className="w-4 h-4 mr-1" />
                                                            <span className="font-medium">{job.company}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                                                    <div className="flex items-center">
                                                        <MapPin className="w-4 h-4 mr-1" />
                                                        {job.location}
                                                    </div>
                                                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                                                        {job.type}
                                                    </span>
                                                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                                                        {job.job_category.name}
                                                    </span>
                                                    <div className="flex items-center">
                                                        <Clock className="w-4 h-4 mr-1" />
                                                        {formatDate(job.created_at)}
                                                    </div>
                                                </div>
                                                
                                                <p className="text-gray-700 line-clamp-2">
                                                    {job.description.replace(/<[^>]*>/g, '').substring(0, 200)}...
                                                </p>
                                            </div>
                                            
                                            <div className="ml-4 flex flex-col items-end">
                                                {job.salary_range && (
                                                    <div className="text-sm font-medium text-green-600 mb-2">
                                                        {job.salary_range}
                                                    </div>
                                                )}
                                                <Button variant="outline" size="sm">
                                                    View Details
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="text-6xl mb-4">🔍</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
                            <p className="text-gray-600 mb-6">Try adjusting your search criteria or clear the filters.</p>
                            <Button onClick={clearFilters}>Clear Filters</Button>
                        </div>
                    )}

                    {/* Pagination */}
                    {jobs.last_page > 1 && (
                        <div className="mt-8 flex justify-center">
                            <nav className="flex items-center space-x-2">
                                {jobs.links.map((link, index) => (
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
                </div>
            </div>
        </AppShell>
    );
}