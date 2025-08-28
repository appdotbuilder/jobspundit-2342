import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Eye, FileText, Sparkles } from 'lucide-react';

export default function ResumeBuilder() {
    return (
        <AppShell>
            <Head title="Resume Builder - JobsPundit.com" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Resume Builder 📄</h1>
                                <p className="text-gray-600 mt-2">
                                    Create a professional, ATS-friendly resume that gets you noticed
                                </p>
                            </div>
                            <Link href="/tools">
                                <Button variant="outline">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Tools
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Coming Soon Content */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center bg-white rounded-2xl shadow-lg p-12">
                        <div className="text-8xl mb-6">🚧</div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Coming Soon!</h2>
                        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                            We're working hard to bring you the most advanced resume builder that will help you create 
                            professional, ATS-optimized resumes in minutes.
                        </p>

                        {/* Feature Preview */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            <div className="bg-purple-50 p-6 rounded-lg">
                                <FileText className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">ATS-Optimized</h3>
                                <p className="text-sm text-gray-600">Ensure your resume passes applicant tracking systems</p>
                            </div>
                            
                            <div className="bg-green-50 p-6 rounded-lg">
                                <Sparkles className="w-8 h-8 text-green-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
                                <p className="text-sm text-gray-600">Get intelligent suggestions for content and formatting</p>
                            </div>
                            
                            <div className="bg-blue-50 p-6 rounded-lg">
                                <Download className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">Easy Export</h3>
                                <p className="text-sm text-gray-600">Download in PDF, Word, and other popular formats</p>
                            </div>
                        </div>

                        {/* What's Coming */}
                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8 mb-8">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Coming:</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-700">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                        Professional templates for all industries
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                        Real-time preview and editing
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                        Content suggestions based on job descriptions
                                    </li>
                                </ul>
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-700">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                        Multiple export formats
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                        ATS compatibility checker
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                        Mobile-friendly editor
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="space-y-4">
                            <p className="text-gray-600">
                                In the meantime, explore our other tools or browse available jobs
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/tools/cover-letter">
                                    <Button size="lg" className="bg-green-600 hover:bg-green-700">
                                        Try Cover Letter Generator
                                    </Button>
                                </Link>
                                <Link href="/jobs">
                                    <Button size="lg" variant="outline">
                                        Browse Jobs
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Resume Builder Matters */}
                <div className="bg-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why a Great Resume Matters</h2>
                            <p className="text-lg text-gray-600">Your resume is often the first impression you make on potential employers</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Eye className="w-8 h-8 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">6 Seconds</h3>
                                <p className="text-gray-600">Average time recruiters spend reviewing a resume</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FileText className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">75%</h3>
                                <p className="text-gray-600">Of resumes never make it past ATS systems</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Sparkles className="w-8 h-8 text-purple-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">3x More</h3>
                                <p className="text-gray-600">Likely to get interviews with a professional resume</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}