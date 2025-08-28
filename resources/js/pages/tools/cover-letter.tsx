import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mail, Sparkles, FileText, CheckCircle } from 'lucide-react';

export default function CoverLetter() {
    return (
        <AppShell>
            <Head title="Cover Letter Generator - JobsPundit.com" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Cover Letter Generator ✉️</h1>
                                <p className="text-gray-600 mt-2">
                                    Write compelling, personalized cover letters that get results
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
                            We're developing an intelligent cover letter generator that will help you create 
                            personalized, compelling cover letters that complement your resume perfectly.
                        </p>

                        {/* Feature Preview */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            <div className="bg-green-50 p-6 rounded-lg">
                                <Mail className="w-8 h-8 text-green-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">Personalized</h3>
                                <p className="text-sm text-gray-600">Tailored to specific job postings and companies</p>
                            </div>
                            
                            <div className="bg-blue-50 p-6 rounded-lg">
                                <Sparkles className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
                                <p className="text-sm text-gray-600">Smart suggestions based on industry best practices</p>
                            </div>
                            
                            <div className="bg-purple-50 p-6 rounded-lg">
                                <FileText className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">Multiple Formats</h3>
                                <p className="text-sm text-gray-600">Export in various formats for different applications</p>
                            </div>
                        </div>

                        {/* What's Coming */}
                        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-8 mb-8">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Coming:</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                                        Industry-specific templates
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                                        Job posting analysis
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                                        Keyword optimization
                                    </li>
                                </ul>
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                                        Tone adjustment options
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                                        Real-time editing
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                                        Export to multiple formats
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Cover Letter Tips */}
                        <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-6 mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 Cover Letter Tips</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                                <div>
                                    <strong>Do:</strong>
                                    <ul className="mt-1 space-y-1">
                                        <li>• Address the hiring manager by name</li>
                                        <li>• Customize for each application</li>
                                        <li>• Highlight relevant achievements</li>
                                        <li>• Show enthusiasm for the role</li>
                                    </ul>
                                </div>
                                <div>
                                    <strong>Don't:</strong>
                                    <ul className="mt-1 space-y-1">
                                        <li>• Use generic templates</li>
                                        <li>• Repeat your resume verbatim</li>
                                        <li>• Make it too long (keep it under 1 page)</li>
                                        <li>• Forget to proofread</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="space-y-4">
                            <p className="text-gray-600">
                                In the meantime, explore our other tools or browse available jobs
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/tools/dp-maker">
                                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                                        Try DP Maker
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

                {/* Why Cover Letters Matter */}
                <div className="bg-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Cover Letters Still Matter</h2>
                            <p className="text-lg text-gray-600">Stand out from the crowd with a compelling cover letter</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-green-600">40%</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Better Response Rate</h3>
                                <p className="text-gray-600">Applications with cover letters get 40% more responses</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-blue-600">58%</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Recruiter Preference</h3>
                                <p className="text-gray-600">Of recruiters prefer applications with cover letters</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-purple-600">2x</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Interview Chances</h3>
                                <p className="text-gray-600">Double your chances of getting an interview</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}