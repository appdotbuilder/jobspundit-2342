import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { 
    FileText, 
    Mail, 
    Image, 
    ArrowLeft, 
    CheckCircle,
    Sparkles 
} from 'lucide-react';

export default function ToolsIndex() {
    const tools = [
        {
            id: 'resume-builder',
            name: 'Resume Builder',
            description: 'Create a professional, ATS-friendly resume that gets you noticed by employers',
            icon: '📄',
            iconComponent: FileText,
            href: '/tools/resume-builder',
            color: 'purple',
            features: [
                'Professional templates',
                'ATS-optimized formatting',
                'Real-time preview',
                'PDF download'
            ],
            comingSoon: false
        },
        {
            id: 'cover-letter',
            name: 'Cover Letter Generator',
            description: 'Write compelling, personalized cover letters that complement your resume perfectly',
            icon: '✉️',
            iconComponent: Mail,
            href: '/tools/cover-letter',
            color: 'green',
            features: [
                'Personalized content',
                'Industry-specific templates',
                'AI-powered suggestions',
                'Multiple formats'
            ],
            comingSoon: false
        },
        {
            id: 'dp-maker',
            name: 'Professional DP Maker',
            description: 'Create stunning professional profile pictures for LinkedIn, resumes, and business cards',
            icon: '🖼️',
            iconComponent: Image,
            href: '/tools/dp-maker',
            color: 'blue',
            features: [
                'Professional backgrounds',
                'Auto image enhancement',
                'Multiple sizes',
                'Instant download'
            ],
            comingSoon: false
        }
    ];

    const getColorClasses = (color: string) => {
        const colors = {
            purple: {
                bg: 'bg-purple-50',
                border: 'border-purple-200',
                text: 'text-purple-600',
                button: 'bg-purple-600 hover:bg-purple-700'
            },
            green: {
                bg: 'bg-green-50',
                border: 'border-green-200',
                text: 'text-green-600',
                button: 'bg-green-600 hover:bg-green-700'
            },
            blue: {
                bg: 'bg-blue-50',
                border: 'border-blue-200',
                text: 'text-blue-600',
                button: 'bg-blue-600 hover:bg-blue-700'
            }
        };
        return colors[color as keyof typeof colors] || colors.blue;
    };

    return (
        <AppShell>
            <Head title="Career Tools - JobsPundit.com" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-4">Career Tools 🛠️</h1>
                                <p className="text-xl text-gray-600 max-w-2xl">
                                    Everything you need to create professional job application materials and land your dream job
                                </p>
                            </div>
                            <Link href="/">
                                <Button variant="outline">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Home
                                </Button>
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center p-6 bg-blue-50 rounded-lg">
                                <div className="text-3xl font-bold text-blue-600">10,000+</div>
                                <div className="text-blue-800">Resumes Created</div>
                            </div>
                            <div className="text-center p-6 bg-green-50 rounded-lg">
                                <div className="text-3xl font-bold text-green-600">95%</div>
                                <div className="text-green-800">Success Rate</div>
                            </div>
                            <div className="text-center p-6 bg-purple-50 rounded-lg">
                                <div className="text-3xl font-bold text-purple-600">Free</div>
                                <div className="text-purple-800">Always Free to Use</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tools Grid */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {tools.map((tool) => {
                            const colorClasses = getColorClasses(tool.color);
                            const IconComponent = tool.iconComponent;
                            
                            return (
                                <div
                                    key={tool.id}
                                    className={`bg-white rounded-2xl shadow-lg border-2 ${colorClasses.border} hover:shadow-xl transition-all duration-200 overflow-hidden group`}
                                >
                                    {/* Tool Header */}
                                    <div className={`${colorClasses.bg} p-8 text-center`}>
                                        <div className="text-6xl mb-4">{tool.icon}</div>
                                        <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                            {tool.name}
                                        </h2>
                                        <p className="text-gray-600 leading-relaxed">
                                            {tool.description}
                                        </p>
                                    </div>

                                    {/* Features */}
                                    <div className="p-6">
                                        <div className="space-y-3 mb-6">
                                            {tool.features.map((feature, index) => (
                                                <div key={index} className="flex items-center">
                                                    <CheckCircle className={`w-5 h-5 ${colorClasses.text} mr-3 flex-shrink-0`} />
                                                    <span className="text-gray-700">{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* CTA Button */}
                                        <Link href={tool.href} className="block">
                                            <Button 
                                                className={`w-full ${colorClasses.button} text-white`}
                                                size="lg"
                                                disabled={tool.comingSoon}
                                            >
                                                {tool.comingSoon ? (
                                                    <>
                                                        <Sparkles className="w-4 h-4 mr-2" />
                                                        Coming Soon
                                                    </>
                                                ) : (
                                                    <>
                                                        <IconComponent className="w-4 h-4 mr-2" />
                                                        Try {tool.name}
                                                    </>
                                                )}
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* How It Works Section */}
                <div className="bg-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
                            <p className="text-lg text-gray-600">Get professional job application materials in three simple steps</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-blue-600">1</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Choose Your Tool</h3>
                                <p className="text-gray-600">Select the tool you need - resume builder, cover letter generator, or DP maker</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-green-600">2</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Customize & Create</h3>
                                <p className="text-gray-600">Fill in your information and customize the design to match your style</p>
                            </div>

                            <div className="text-center">
                                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-purple-600">3</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Download & Apply</h3>
                                <p className="text-gray-600">Download your professional materials and start applying to jobs with confidence</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
                    <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Ready to Land Your Dream Job? 🚀
                        </h2>
                        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                            Join thousands of job seekers who have successfully landed their dream jobs using our professional tools
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/tools/resume-builder">
                                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                                    <FileText className="w-4 h-4 mr-2" />
                                    Start Building Resume
                                </Button>
                            </Link>
                            <Link href="/jobs">
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                                    Browse Jobs
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}