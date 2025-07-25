'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function SportsBetting() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center space-x-3">
                <Image
                  src="/logo.png"
                  alt="CapAnalytics Logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto"
                  priority
                />
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Image
                    src="/logo-parts/C_only.png"
                    alt="C"
                    width={20}
                    height={32}
                    className="h-8 w-auto"
                  />
                  <span className="text-gray-900 -mr-3">ap</span>
                  <Image
                    src="/logo-parts/A_only.png"
                    alt="A"
                    width={28}
                    height={44}
                    className="h-12 w-auto ml-1 mt-1"
                  />
                  <span className="text-gray-900 -ml-3">nalytics</span>
                </h1>
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <Link href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</Link>
                <Link href="/#about" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">About</Link>
                <Link href="/#services" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Services</Link>
                <Link href="/#contact" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Sports Betting & Analytics
              <span className="text-blue-600"> Department</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Meet the masterminds behind our AI-powered winning predictive models and sports analytics platform. 
              From deep learning algorithms to neural networks and sharp soccer insights, we&apos;re revolutionizing how the world approaches sports betting with cutting-edge artificial intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Video Overview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Department Overview</h2>
            <p className="text-lg text-gray-600">
              Get an inside look at our sports betting and analytics capabilities
            </p>
          </div>
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-xl">
            <video 
              controls 
              className="w-full h-full object-cover"
              poster="/logo.png"
            >
              <source src="/Capanalytics v1 (1).mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-100/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The brilliant minds driving innovation in sports analytics and betting technology
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Eric Loconto */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden mr-6">
                    <Image
                      src="/21-loconto-eric_opt.jpg"
                      alt="Eric Loconto"
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Eric Loconto</h3>
                    <p className="text-blue-600 font-semibold">Head of Sports Analytics & Machine Learning</p>
                  </div>
                </div>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Eric Loconto brings over 5+ years of experience in the sports betting and analytics industry, 
                    with a Master&apos;s degree from Columbia University in Data Science, specializing in sports analytics and machine learning.
                  </p>
                  <p>
                    As the mastermind coder behind our AI-powered machine learning models and specialized automation tools, 
                    Eric has developed cutting-edge neural networks and predictive algorithms that consistently outperform the market using deep learning techniques.
                  </p>
                  <p>
                    His expertise spans the core three American sports - American Football, Baseball, and Basketball - 
                    where he has built sophisticated AI models that analyze player performance, team dynamics, and market inefficiencies using advanced machine learning algorithms.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• AI & Machine Learning Model Development</li>
                      <li>• Neural Networks & Deep Learning</li>
                      <li>• Predictive Analytics for American Sports</li>
                      <li>• Automation & Algorithm Development</li>
                      <li>• Data Science & Statistical Modeling</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Tal */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden mr-6">
                    <Image
                      src="/Tal.jpg"
                      alt="Tal"
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Tal</h3>
                    <p className="text-blue-600 font-semibold">Soccer Analytics Specialist & Sharp Bettor</p>
                  </div>
                </div>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Tal is a soccer savant and indisputably one of the best sharp soccer bettors in the entire space. 
                    With a background as a former soccer player, he brings unique insights that only someone who has played 
                    at a high level can provide.
                  </p>
                  <p>
                    With over 5+ years of experience betting soccer, Tal has established himself as a trusted voice in the 
                    soccer betting community, known for his sharp analysis and consistent winning strategies.
                  </p>
                  <p>
                    He is well-established on X (formerly Twitter) where he shares his insights and analysis with a growing 
                    community of soccer betting enthusiasts.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Track Record & Links:</h4>
                    <div className="space-y-2">
                      <a 
                        href="https://x.com/TalsTakes" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                        Follow on X: @TalsTakes
                      </a>
                      <a 
                        href="https://docs.google.com/spreadsheets/d/1WFY7t_obXFoAJkcJUSPgm4u1R-XGzVo70jChoEGvipA/edit?pli=1&gid=1023463960#gid=1023463960" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                        </svg>
                        View 2025 Betting Tracker
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What We Deliver</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From AI-powered daily picks to comprehensive consulting services, our team delivers results that speak for themselves using cutting-edge machine learning technology.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Daily Picks</h3>
              <p className="text-gray-600">AI-powered, data-driven picks across all major sports with proven track records using machine learning algorithms.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Consulting Services</h3>
              <p className="text-gray-600">Expert guidance for sportsbooks, teams, and individual bettors looking to optimize their strategies with AI-powered insights.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Custom Models</h3>
              <p className="text-gray-600">Bespoke AI and machine learning models tailored to your specific sports and betting strategies using neural networks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-100/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ready to Start Winning?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Join the ranks of successful bettors who trust our analytics and insights. 
            From daily picks to custom consulting, we&apos;re here to help you beat the odds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/#contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Get Started Today
            </Link>
            <Link 
              href="/"
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p>&copy; 2024 CapAnalytics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
} 