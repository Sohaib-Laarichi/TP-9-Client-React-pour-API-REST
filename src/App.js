"use client"

import CompteList from "./components/CompteList"
import CompteForm from "./components/CompteForm"
import { useState, useCallback } from "react"

function App() {
    const [refreshTrigger] = useState(0)
    const [newAccount, setNewAccount] = useState(null)

    const handleAccountCreated = useCallback((account) => {
        setNewAccount(account)
    }, [])

    return (
        <div className="min-h-screen flex flex-col" style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        }}>
            {/* Animated Background Overlay */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
            </div>

            {/* Navbar */}
            <nav className="relative z-10 bg-white/10 backdrop-blur-lg shadow-lg border-b border-white/20">
                <div className="container mx-auto flex items-center justify-between px-6 py-4">
                    <div className="flex items-center space-x-3">
                        <div className="bg-gradient-to-br from-white to-purple-100 p-3 rounded-xl shadow-lg">
                            <i className="bi bi-bank2 text-3xl text-purple-600"></i>
                        </div>
                        <div>
                            <h1 className="text-white text-2xl font-bold tracking-tight">
                                Bank Manager
                            </h1>
                            <p className="text-purple-100 text-xs">Modern Banking Solution</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        <div className="text-white/80 text-sm">
                            <i className="bi bi-clock me-1"></i>
                            {new Date().toLocaleDateString('en-US', { 
                                weekday: 'short', 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                            })}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Create Account Card - Takes 1 column */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-3xl p-6 h-full transform transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50">
                            <div className="flex items-center mb-6">
                                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl mr-3">
                                    <i className="bi bi-plus-circle text-white text-2xl"></i>
                                </div>
                                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    New Account
                                </h2>
                            </div>
                            <CompteForm onAccountCreated={handleAccountCreated} />
                        </div>
                    </div>

                    {/* Account List - Takes 2 columns */}
                    <div className="lg:col-span-2">
                        <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-3xl p-6 transform transition-all duration-300 hover:shadow-purple-500/50">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center">
                                    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl mr-3">
                                        <i className="bi bi-list-ul text-white text-2xl"></i>
                                    </div>
                                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                        Account List
                                    </h2>
                                </div>
                            </div>
                            <CompteList refreshTrigger={refreshTrigger} newAccount={newAccount} />
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 bg-white/10 backdrop-blur-lg border-t border-white/20 text-white text-center py-6 mt-auto">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <p className="text-sm mb-2 md:mb-0">
                            © {new Date().getFullYear()} Bank Account Management System — Powered by React
                        </p>
                        <div className="flex items-center space-x-4">
                            <a href="#" className="hover:text-purple-200 transition-colors">
                                <i className="bi bi-github text-xl"></i>
                            </a>
                            <a href="#" className="hover:text-purple-200 transition-colors">
                                <i className="bi bi-linkedin text-xl"></i>
                            </a>
                            <a href="#" className="hover:text-purple-200 transition-colors">
                                <i className="bi bi-envelope text-xl"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            <style jsx>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    );
}

export default App