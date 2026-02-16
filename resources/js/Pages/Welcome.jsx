import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Wedding Organizer SaaS" />
            <div className="bg-white text-gray-800 font-sans min-h-screen selection:bg-rose-500 selection:text-white">

                {/* Navbar */}
                <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center">
                        <span className="text-2xl font-bold text-rose-600">WeddingOS</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/login"
                            className="text-gray-600 hover:text-rose-600 font-medium transition duration-150 ease-in-out"
                        >
                            Log in
                        </Link>
                        <Link
                            href="/register"
                            className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 rounded-full font-medium transition duration-150 ease-in-out shadow-lg shadow-rose-500/30"
                        >
                            Get Started
                        </Link>
                    </div>
                </nav>

                {/* Hero Section */}
                <header className="container mx-auto px-6 py-16 md:py-24 lg:py-32 text-center md:text-left flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-12 md:mb-0">
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Plan Your Perfect <br />
                            <span className="text-rose-600">Wedding Day</span> with Ease.
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
                            The all-in-one platform for Wedding Organizers and Couples. Manage guests, budgets, checklists, and vendors in one beautiful place.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                            <Link
                                href="/register"
                                className="px-8 py-3 bg-rose-600 text-white rounded-full font-bold text-lg hover:bg-rose-700 transition shadow-xl shadow-rose-600/20"
                            >
                                Start for Free
                            </Link>
                            <a
                                href="#features"
                                className="px-8 py-3 bg-gray-100 text-gray-800 rounded-full font-bold text-lg hover:bg-gray-200 transition"
                            >
                                Learn More
                            </a>
                        </div>
                    </div>
                    <div className="md:w-1/2 relative">
                        {/* Decorative blobs */}
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
                        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

                        {/* Placeholder for Hero Image */}
                        <div className="relative bg-gradient-to-tr from-rose-500 to-purple-600 rounded-2xl p-1 shadow-2xl rotate-2 hover:rotate-0 transition duration-500 ease-in-out">
                            <div className="bg-white rounded-xl overflow-hidden h-64 md:h-96 flex items-center justify-center">
                                <span className="text-gray-400 text-lg">
                                    [Dashboard Preview Image]
                                </span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Features Section */}
                <section id="features" className="bg-gray-50 py-20">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
                            Everything You Need to Say "I Do"
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Feature 1 */}
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
                                <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 text-rose-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-4">Smart Checklists</h3>
                                <p className="text-gray-600">
                                    Stay on track with automated to-do lists assigned to the right people at the right time.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
                                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 text-purple-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-4">Budget Tracking</h3>
                                <p className="text-gray-600">
                                    Monitor every expense. Create estimates, track payments, and never go over budget again.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
                                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-4">Vendor Management</h3>
                                <p className="text-gray-600">
                                    Keep all your vendor contacts, contracts, and portfolios in one accessible location.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-white py-10 border-t border-gray-100">
                    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <span className="text-xl font-bold text-gray-800">WeddingOS</span>
                            <p className="text-sm text-gray-500 mt-1">© {new Date().getFullYear()} All rights reserved.</p>
                        </div>
                        <div className="flex space-x-6 text-gray-600">
                            <a href="#" className="hover:text-rose-600 transition">Privacy</a>
                            <a href="#" className="hover:text-rose-600 transition">Terms</a>
                            <a href="#" className="hover:text-rose-600 transition">Contact</a>
                        </div>
                    </div>
                </footer>
            </div>

            <style>{`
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
            `}</style>
        </>
    );
}
