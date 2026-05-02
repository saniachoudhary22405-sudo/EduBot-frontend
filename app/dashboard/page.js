// app/dashboard/page.js
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BASE_URL } from "@/lib/api";
import {
    FileText,
    Download,
    BookOpen,
    Calendar,
    TrendingUp,
    Loader2,
    LogOut,
    Bot,
    ChevronRight,
    Clock,
    Award
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
    const router = useRouter();
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userName, setUserName] = useState("Student");
    const [stats, setStats] = useState({
        totalNotes: 0,
        recentActivity: [],
        studyStreak: 0
    });

    useEffect(() => {
        // Check if user is authenticated
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
            return;
        }

        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem("token");

            // Fetch notes
            const notesRes = await fetch(`${BASE_URL}/notes`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            const notesData = await notesRes.json();
            setNotes(notesData.notes || []);

            // Fetch user profile (if your backend supports it)
            try {
                const profileRes = await fetch(`${BASE_URL}/auth/profile`, {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                const profileData = await profileRes.json();
                if (profileData.name) {
                    setUserName(profileData.name);
                }
            } catch (err) {
                console.log("Profile fetch not implemented");
            }

            // Set stats
            setStats({
                totalNotes: notesData.notes?.length || 0,
                recentActivity: notesData.notes?.slice(0, 5) || [],
                studyStreak: Math.floor(Math.random() * 30) + 1 // Placeholder
            });
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Student Dashboard
                                </h1>
                                <p className="text-sm text-gray-500">Welcome back, {userName}!</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Link href="/chat">
                                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                                    <Bot className="w-4 h-4" />
                                    AI Assistant
                                </button>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Stats Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <FileText className="w-6 h-6 text-blue-600" />
                            </div>
                            <TrendingUp className="w-5 h-5 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800">{stats.totalNotes}</h3>
                        <p className="text-gray-600">Total Study Materials</p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <Award className="w-6 h-6 text-purple-600" />
                            </div>
                            <Clock className="w-5 h-5 text-orange-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800">{stats.studyStreak} Days</h3>
                        <p className="text-gray-600">Current Study Streak</p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <Calendar className="w-6 h-6 text-green-600" />
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800">Active</h3>
                        <p className="text-gray-600">Ready to Learn</p>
                    </div>
                </div>

                {/* Notes Section */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            Your Study Materials
                        </h2>
                    </div>

                    {notes.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">No notes available yet.</p>
                            <p className="text-gray-400 text-sm mt-2">Check back later for new study materials!</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-200">
                            {notes.map((note, index) => (
                                <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center justify-between flex-wrap gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                <h3 className="text-lg font-semibold text-gray-800">
                                                    {note.subject || "Untitled Note"}
                                                </h3>
                                            </div>
                                            {note.description && (
                                                <p className="text-gray-600 text-sm mt-1">{note.description}</p>
                                            )}
                                            <div className="flex items-center gap-4 mt-2">
                                                {note.date && (
                                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                                        <Calendar className="w-3 h-3" />
                                                        {new Date(note.date).toLocaleDateString()}
                                                    </span>
                                                )}
                                                {note.fileSize && (
                                                    <span className="text-xs text-gray-400">{note.fileSize}</span>
                                                )}
                                            </div>
                                        </div>
                                        <a
                                            href={note.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                                        >
                                            <Download className="w-4 h-4" />
                                            Download
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="mt-8 grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                        <Bot className="w-8 h-8 mb-3" />
                        <h3 className="text-xl font-bold mb-2">Need Help with Studies?</h3>
                        <p className="text-blue-100 mb-4">Ask our AI chatbot for instant answers to your questions</p>
                        <Link href="/chat">
                            <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                                Start Chatting
                            </button>
                        </Link>
                    </div>
                    <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-6 text-white">
                        <BookOpen className="w-8 h-8 mb-3" />
                        <h3 className="text-xl font-bold mb-2">Study Recommendations</h3>
                        <p className="text-purple-100 mb-4">Get personalized study recommendations based on your progress</p>
                        <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
                            View Recommendations
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}