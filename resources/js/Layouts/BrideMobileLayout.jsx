import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function BrideMobileLayout({ children, title }) {
    const { url } = usePage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Helper to check active state
    const isActive = (path) => url.startsWith(path);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Top Bar - Elegant Glass Effect */}
            <div className="bg-white/80 backdrop-blur-md px-4 py-3 shadow-sm sticky top-0 z-40 flex justify-between items-center border-b border-gray-100 transition-all duration-300">
                <span className="font-semibold text-lg text-gray-800 tracking-tight">WartaWA</span>
                <Link href="/profile" className="w-8 h-8 rounded-full bg-gray-100 overflow-hidden border border-purple-100 ring-2 ring-transparent hover:ring-purple-100 transition">
                    <img
                        src={`https://ui-avatars.com/api/?name=User&background=f3e8ff&color=7c3aed`}
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                </Link>
            </div>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-24 px-4 py-4">
                {title && <h1 className="text-xl font-light text-gray-800 mb-4 tracking-wide">{title}</h1>}
                {children}
            </main>

            {/* Bottom Navigation - Glass Effect */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-200 px-4 py-2 pb-safe z-50 flex justify-between items-center text-[10px] font-medium text-gray-400">
                <Link
                    href="/dashboard"
                    className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${isActive('/dashboard') ? 'text-purple-600 scale-105' : 'hover:text-purple-400'}`}
                >
                    <svg className={`w-6 h-6 mb-1 ${isActive('/dashboard') ? 'text-purple-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                    <span>Home</span>
                </Link>

                <Link
                    href="/checklist"
                    className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${isActive('/checklist') ? 'text-purple-600 scale-105' : 'hover:text-purple-400'}`}
                >
                    <svg className={`w-6 h-6 mb-1 ${isActive('/checklist') ? 'text-purple-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                    <span>Tasks</span>
                </Link>

                <Link
                    href="/timeline"
                    className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${isActive('/timeline') ? 'text-purple-600 scale-105' : 'hover:text-purple-400'}`}
                >
                    <svg className={`w-6 h-6 mb-1 ${isActive('/timeline') ? 'text-purple-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <span>Timeline</span>
                </Link>

                <Link
                    href="/guests"
                    className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${isActive('/guests') ? 'text-purple-600 scale-105' : 'hover:text-purple-400'}`}
                >
                    <svg className={`w-6 h-6 mb-1 ${isActive('/guests') ? 'text-purple-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                    <span>Guests</span>
                </Link>

                <button
                    onClick={() => setIsMenuOpen(true)}
                    className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${isMenuOpen ? 'text-purple-600 scale-105' : 'hover:text-purple-400'}`}
                >
                    <svg className={`w-6 h-6 mb-1 ${isMenuOpen ? 'text-purple-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    <span>More</span>
                </button>
            </nav>

            {/* Menu Drawer Overlay */}
            {/* Added animation class usage logic would be needed for true animation, but standard conditional verify is fine for now */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsMenuOpen(false)}
                    ></div>
                    <div className="relative w-72 bg-white/90 backdrop-blur-xl h-full shadow-2xl p-6 flex flex-col border-l border-white/50">
                        <div className="flex justify-between items-center mb-10 pt-4">
                            <h2 className="text-2xl font-light text-gray-800">Menu</h2>
                            <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 p-2 hover:bg-gray-100 rounded-full transition">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <div className="flex-1 space-y-2">
                            <Link href="/budget" className="flex items-center gap-4 p-4 text-gray-600 hover:bg-purple-50/50 hover:text-purple-600 rounded-2xl transition group">
                                <span className="p-2 bg-gray-50 text-gray-400 group-hover:bg-purple-100 group-hover:text-purple-600 rounded-xl transition">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </span>
                                <span className="font-medium">Budget</span>
                            </Link>
                            <Link href="/vendors" className="flex items-center gap-4 p-4 text-gray-600 hover:bg-purple-50/50 hover:text-purple-600 rounded-2xl transition group">
                                <span className="p-2 bg-gray-50 text-gray-400 group-hover:bg-purple-100 group-hover:text-purple-600 rounded-xl transition">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                </span>
                                <span className="font-medium">Vendors</span>
                            </Link>
                            <Link href="/my-wedding" className="flex items-center gap-4 p-4 text-gray-600 hover:bg-purple-50/50 hover:text-purple-600 rounded-2xl transition group">
                                <span className="p-2 bg-gray-50 text-gray-400 group-hover:bg-purple-100 group-hover:text-purple-600 rounded-xl transition">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                                </span>
                                <span className="font-medium">My Wedding</span>
                            </Link>
                            <div className="h-px bg-gray-100 my-4 mx-4"></div>
                            <Link href="/profile" className="flex items-center gap-4 p-4 text-gray-600 hover:bg-purple-50/50 hover:text-purple-600 rounded-2xl transition group">
                                <span className="p-2 bg-gray-50 text-gray-400 group-hover:bg-purple-100 group-hover:text-purple-600 rounded-xl transition">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573-1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                </span>
                                <span className="font-medium">Settings</span>
                            </Link>
                            <Link href="/logout" method="post" as="button" className="flex w-full items-center gap-4 p-4 text-red-500 hover:bg-red-50 rounded-2xl transition group">
                                <span className="p-2 bg-red-50 text-red-500 group-hover:bg-red-100 rounded-xl transition">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                                </span>
                                <span className="font-medium">Log Out</span>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
