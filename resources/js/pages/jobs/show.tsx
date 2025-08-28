import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { 
    MapPin, 
    Building, 
    Clock, 
    DollarSign, 
    ExternalLink, 
    Mail,
    ArrowLeft,
    CheckCircle,
    Star
} from 'lucide-react';

interface JobListing {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string;
    salary_range: string | null;
    description: string;
    requirements: string[] | null;
    benefits: string[] | null;
    application_url: string | null;
    application_email: string | null;
    is_featured: boolean;
    created_at: string;
    job_category: {
        name: string;
        icon: string;
    };
}

interface Props {
    job: JobListing;
    relatedJobs: JobListing[];
    [key: string]: unknown;
}

export default function JobShow({ job, relatedJobs }: Props) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return 'Posted today';
        if (diffDays === 2) return 'Posted yesterday';
        if (diffDays <= 7) return `Posted ${diffDays - 1} days ago`;
        return `Posted on ${date.toLocaleDateString()}`;
    };

    const handleApply = () => {
        if (job.application_url) {
            window.open(job.application_url, '_blank');
        } else if (job.application_email) {
            window.location.href = `mailto:${job.application_email}?subject=Application for ${job.title} position`;
        }
    };

    return (
        <AppShell>
            <Head title={`${job.title} at ${job.company} - JobsPundit.com`} />
            
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Back Button */}
                    <div className="mb-6">
                        <Link href="/jobs" className="inline-flex items-center text-gray-600 hover:text-gray-900">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Jobs
                        </Link>
                    </div>

                    {/* Job Header */}
                    <div className="bg-white rounded-lg shadow-sm border p-8 mb-6">
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-start space-x-4">
                                <div className="text-4xl">{job.job_category.icon}</div>
                                <div>
                                    <div className="flex items-center mb-2">
                                        <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                                        {job.is_featured && (
                                            <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                <Star className="w-3 h-3 mr-1" />
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center text-gray-600 mb-4">
                                        <Building className="w-5 h-5 mr-2" />
                                        <span className="text-lg font-medium">{job.company}</span>
                                    </div>
                                    
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                        <div className="flex items-center">
                                            <MapPin className="w-4 h-4 mr-1" />
                                            {job.location}
                                        </div>
                                        <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full font-medium">
                                            {job.type}
                                        </span>
                                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                                            {job.job_category.name}
                                        </span>
                                        <div className="flex items-center">
                                            <Clock className="w-4 h-4 mr-1" />
                                            {formatDate(job.created_at)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="text-right">
                                {job.salary_range && (
                                    <div className="flex items-center text-green-600 font-semibold mb-4">
                                        <DollarSign className="w-5 h-5 mr-1" />
                                        {job.salary_range}
                                    </div>
                                )}
                                <Button
                                    onClick={handleApply}
                                    size="lg"
                                    className="w-full sm:w-auto"
                                >
                                    {job.application_url ? (
                                        <>
                                            <ExternalLink className="w-4 h-4 mr-2" />
                                            Apply Now
                                        </>
                                    ) : (
                                        <>
                                            <Mail className="w-4 h-4 mr-2" />
                                            Apply via Email
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Job Description */}
                            <div className="bg-white rounded-lg shadow-sm border p-6">
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
                                <div 
                                    className="prose prose-gray max-w-none"
                                    dangerouslySetInnerHTML={{ __html: job.description }}
                                />
                            </div>

                            {/* Requirements */}
                            {job.requirements && job.requirements.length > 0 && (
                                <div className="bg-white rounded-lg shadow-sm border p-6">
                                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h2>
                                    <ul className="space-y-2">
                                        {job.requirements.map((requirement, index) => (
                                            <li key={index} className="flex items-start">
                                                <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                                <span className="text-gray-700">{requirement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Benefits */}
                            {job.benefits && job.benefits.length > 0 && (
                                <div className="bg-white rounded-lg shadow-sm border p-6">
                                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Benefits & Perks</h2>
                                    <ul className="space-y-2">
                                        {job.benefits.map((benefit, index) => (
                                            <li key={index} className="flex items-start">
                                                <Star className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                                                <span className="text-gray-700">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Apply Section */}
                            <div className="bg-white rounded-lg shadow-sm border p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Apply for this job</h3>
                                <Button
                                    onClick={handleApply}
                                    size="lg"
                                    className="w-full mb-4"
                                >
                                    {job.application_url ? (
                                        <>
                                            <ExternalLink className="w-4 h-4 mr-2" />
                                            Apply Now
                                        </>
                                    ) : (
                                        <>
                                            <Mail className="w-4 h-4 mr-2" />
                                            Apply via Email
                                        </>
                                    )}
                                </Button>
                                
                                {job.application_email && (
                                    <p className="text-sm text-gray-600">
                                        Or send your resume to:{' '}
                                        <a 
                                            href={`mailto:${job.application_email}`}
                                            className="text-blue-600 hover:underline break-all"
                                        >
                                            {job.application_email}
                                        </a>
                                    </p>
                                )}
                            </div>

                            {/* Job Details */}
                            <div className="bg-white rounded-lg shadow-sm border p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Details</h3>
                                <dl className="space-y-3">
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Job Type</dt>
                                        <dd className="text-sm text-gray-900 capitalize">{job.type}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Category</dt>
                                        <dd className="text-sm text-gray-900">{job.job_category.name}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Location</dt>
                                        <dd className="text-sm text-gray-900">{job.location}</dd>
                                    </div>
                                    {job.salary_range && (
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Salary Range</dt>
                                            <dd className="text-sm text-gray-900 font-medium text-green-600">
                                                {job.salary_range}
                                            </dd>
                                        </div>
                                    )}
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Posted</dt>
                                        <dd className="text-sm text-gray-900">{formatDate(job.created_at)}</dd>
                                    </div>
                                </dl>
                            </div>

                            {/* Related Jobs */}
                            {relatedJobs.length > 0 && (
                                <div className="bg-white rounded-lg shadow-sm border p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Similar Jobs</h3>
                                    <div className="space-y-4">
                                        {relatedJobs.map((relatedJob) => (
                                            <Link
                                                key={relatedJob.id}
                                                href={`/jobs/${relatedJob.id}`}
                                                className="block group"
                                            >
                                                <div className="border rounded-lg p-3 hover:border-blue-200 hover:bg-blue-50 transition-colors">
                                                    <div className="flex items-start">
                                                        <span className="text-lg mr-2">{relatedJob.job_category.icon}</span>
                                                        <div className="min-w-0 flex-1">
                                                            <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 truncate">
                                                                {relatedJob.title}
                                                            </h4>
                                                            <p className="text-xs text-gray-600">{relatedJob.company}</p>
                                                            <p className="text-xs text-gray-500">{relatedJob.location}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}