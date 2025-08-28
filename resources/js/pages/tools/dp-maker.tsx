import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Image, Sparkles, Download, Camera, Palette } from 'lucide-react';

export default function DpMaker() {
    return (
        <AppShell>
            <Head title="Professional DP Maker - JobsPundit.com" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Professional DP Maker 🖼️</h1>
                                <p className="text-gray-600 mt-2">
                                    Create stunning professional profile pictures for LinkedIn and resumes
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
                            We're creating an advanced DP maker that will help you create professional, 
                            eye-catching profile pictures that make a great first impression.
                        </p>

                        {/* Feature Preview */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            <div className="bg-blue-50 p-6 rounded-lg">
                                <Image className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">Auto Enhancement</h3>
                                <p className="text-sm text-gray-600">Automatically enhance lighting, contrast, and clarity</p>
                            </div>
                            
                            <div className="bg-purple-50 p-6 rounded-lg">
                                <Palette className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">Background Options</h3>
                                <p className="text-sm text-gray-600">Choose from professional backgrounds or remove background</p>
                            </div>
                            
                            <div className="bg-green-50 p-6 rounded-lg">
                                <Download className="w-8 h-8 text-green-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">Multiple Sizes</h3>
                                <p className="text-sm text-gray-600">Export in various sizes for different platforms</p>
                            </div>
                        </div>

                        {/* What's Coming */}
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-8">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Coming:</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-700">
                                        <Camera className="w-4 h-4 text-blue-500 mr-3" />
                                        AI-powered photo enhancement
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <Palette className="w-4 h-4 text-blue-500 mr-3" />
                                        Professional background options
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <Sparkles className="w-4 h-4 text-blue-500 mr-3" />
                                        Automatic cropping and centering
                                    </li>
                                </ul>
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-700">
                                        <Image className="w-4 h-4 text-blue-500 mr-3" />
                                        Batch processing
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <Download className="w-4 h-4 text-blue-500 mr-3" />
                                        LinkedIn & resume optimized sizes
                                    </li>
                                    <li className="flex items-center text-gray-700">
                                        <Sparkles className="w-4 h-4 text-blue-500 mr-3" />
                                        Style filters and effects
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Profile Photo Tips */}
                        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-6 mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">📸 Professional Photo Tips</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                                <div>
                                    <strong>Good Photo Practices:</strong>
                                    <ul className="mt-1 space-y-1">
                                        <li>• Use good lighting (natural light is best)</li>
                                        <li>• Smile naturally and make eye contact</li>
                                        <li>• Wear professional attire</li>
                                        <li>• Keep background simple and clean</li>
                                    </ul>
                                </div>
                                <div>
                                    <strong>Avoid These Mistakes:</strong>
                                    <ul className="mt-1 space-y-1">
                                        <li>• Using selfies or casual photos</li>
                                        <li>• Poor lighting or blurry images</li>
                                        <li>• Busy or distracting backgrounds</li>
                                        <li>• Group photos or cropped images</li>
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
                                <Link href="/tools/resume-builder">
                                    <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                                        Try Resume Builder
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

                {/* Why Professional Photos Matter */}
                <div className="bg-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Professional Photos Matter</h2>
                            <p className="text-lg text-gray-600">Your profile photo is often the first thing people notice</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-blue-600">14x</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">More Profile Views</h3>
                                <p className="text-gray-600">LinkedIn profiles with photos get 14x more views</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-purple-600">36x</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">More Messages</h3>
                                <p className="text-gray-600">Receive 36x more messages from recruiters</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-green-600">7x</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Better Impression</h3>
                                <p className="text-gray-600">Professional photos create 7x better first impressions</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Photo Guidelines */}
                <div className="bg-gray-100 py-16">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Platform-Specific Guidelines</h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white rounded-lg p-6 shadow-sm">
                                <h3 className="font-semibold text-gray-900 mb-3">LinkedIn Profile</h3>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• Recommended size: 400x400 pixels</li>
                                    <li>• Head and shoulders shot</li>
                                    <li>• Professional attire</li>
                                    <li>• Clear, high-resolution image</li>
                                </ul>
                            </div>
                            
                            <div className="bg-white rounded-lg p-6 shadow-sm">
                                <h3 className="font-semibold text-gray-900 mb-3">Resume Photo</h3>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• Square format preferred</li>
                                    <li>• Neutral background</li>
                                    <li>• Conservative styling</li>
                                    <li>• Professional lighting</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}