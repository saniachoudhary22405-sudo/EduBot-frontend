// app/page.js
"use client";

import Link from "next/link";
import { Sparkles, Bot, LogIn, UserPlus, LayoutDashboard } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            AI Student Chatbot Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your personal AI learning assistant, ready to help you 24/7 with your studies
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <Bot className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="font-semibold text-gray-800 mb-2">AI-Powered</h3>
            <p className="text-gray-600 text-sm">Get intelligent responses to your questions</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg mb-4"></div>
            <h3 className="font-semibold text-gray-800 mb-2">24/7 Available</h3>
            <p className="text-gray-600 text-sm">Study anytime, anywhere with instant support</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg mb-4"></div>
            <h3 className="font-semibold text-gray-800 mb-2">Personalized</h3>
            <p className="text-gray-600 text-sm">Tailored responses to your learning style</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg mb-4"></div>
            <h3 className="font-semibold text-gray-800 mb-2">Multi-Subject</h3>
            <p className="text-gray-600 text-sm">Covers all academic subjects and topics</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
          <Link href="/register">
            <button className="group px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl">
              <UserPlus className="w-5 h-5" />
              Get Started
            </button>
          </Link>

          <Link href="/login">
            <button className="px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold border-2 border-indigo-600 hover:bg-indigo-50 transition-all duration-200 flex items-center gap-2">
              <LogIn className="w-5 h-5" />
              Login
            </button>
          </Link>

          <Link href="/dashboard">
            <button className="px-8 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-all duration-200 flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </button>
          </Link>

          <Link href="/chat">
            <button className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 flex items-center gap-2">
              <Bot className="w-5 h-5" />
              Try Chatbot
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}