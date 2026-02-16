import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import FlashMessages from '@/Components/FlashMessages';

export default function AppLayout({ children, theme = 'purple', menuItems = [] }) {
    const { auth, url } = usePage().props;
    const currentUrl = usePage().url;
    const user = auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Color mappings
    const colors = {
        purple: {
            text: 'text-purple-600',
            bg: 'bg-purple-600',
            bgHard: 'bg-purple-600',
            bgSoft: 'bg-purple-50',
            bgLight: 'bg-purple-200',
            shadow: 'shadow-purple-200',
            ring: 'focus:ring-purple-200',
            hoverText: 'hover:text-purple-600',
            hoverBg: 'hover:bg-purple-50',
            border: 'border-purple-200',
        },
        blue: {
            text: 'text-blue-600',
            bg: 'bg-blue-600',
            bgHard: 'bg-blue-600',
            bgSoft: 'bg-blue-50',
            bgLight: 'bg-blue-200',
            shadow: 'shadow-blue-200',
            ring: 'focus:ring-blue-200',
            hoverText: 'hover:text-blue-600',
            hoverBg: 'hover:bg-blue-50',
            border: 'border-blue-200',
        },
        rose: { // Keeping rose just in case
            text: 'text-rose-600',
            bg: 'bg-rose-600',
            bgHard: 'bg-rose-600',
            bgSoft: 'bg-rose-50',
            bgLight: 'bg-rose-200',
            shadow: 'shadow-rose-200',
            ring: 'focus:ring-rose-200',
            hoverText: 'hover:text-rose-600',
            hoverBg: 'hover:bg-rose-50',
            border: 'border-rose-200',
        }
    };

    const c = colors[theme] || colors.purple;

    return (
        <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
            <FlashMessages />
            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-center h-20 border-b border-gray-100">
                    <span className="text-2xl font-bold flex items-center gap-2">
                        <span className={c.text}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" clipRule="evenodd" />
                            </svg>
                        </span>
                        <span>WeddingOS</span>
                    </span>
                </div>

                <div className="p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 pl-4">Menu</div>
                    <nav className="space-y-1">
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.route}
                                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors duration-200 ${currentUrl === item.route || currentUrl.startsWith(item.route + '/')
                                    ? `${c.bgHard} text-white shadow-lg ${c.shadow}`
                                    : `text-gray-600 ${c.hoverBg} ${c.hoverText}`
                                    }`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                </svg>
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="p-4 mt-auto absolute bottom-0 w-full mb-4">
                    <div className={`${c.bgSoft} rounded-xl p-4`}>
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full ${c.bgLight} flex items-center justify-center ${c.text} font-bold`}>
                                {user.name.charAt(0)}
                            </div>
                            <div className="overflow-hidden">
                                <h4 className="text-sm font-bold text-gray-800 truncate">{user.name}</h4>
                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                            </div>
                        </div>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="mt-3 w-full flex items-center justify-center px-4 py-2 text-xs font-medium text-red-600 bg-white border border-red-100 rounded-lg hover:bg-red-50 transition"
                        >
                            Sign Out
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="flex items-center justify-between h-20 px-6 bg-white border-b border-gray-100">
                    <div className="flex items-center">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 focus:outline-none lg:hidden">
                            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 6H20M4 12H20M4 18H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <div className="relative mx-4 lg:mx-0">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none">
                                    <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                            <input className={`w-32 pl-10 pr-4 py-2 text-sm text-gray-700 bg-gray-50 rounded-xl focus:outline-none focus:bg-white focus:ring-2 ${c.ring} focus:w-64 transition-all duration-300`} type="text" placeholder="Search here..." />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className={`flex items-center justify-center w-10 h-10 text-gray-400 ${c.hoverText} transition rounded-full ${c.hoverBg}`}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                        </button>
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
                                <img src={`https://ui-avatars.com/api/?name=${user.name}&background=random`} alt="User avatar" className="w-full h-full object-cover" />
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-bold text-gray-700">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.roles?.[0]?.name || 'User'}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
