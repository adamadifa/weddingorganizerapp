import { Head, Link } from '@inertiajs/react';
import BrideMobileLayout from '@/Layouts/BrideMobileLayout';

export default function DashboardMobile({ stats }) {
    const s = stats || {};

    const formatCurrency = (val) => {
        const num = parseFloat(val || 0);
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
        return num.toLocaleString('id-ID');
    };

    return (
        <BrideMobileLayout title="Dashboard">
            <Head title="Mobile Dashboard" />

            {/* Hero / Countdown - Solid Purple */}
            <div className="bg-purple-600 rounded-2xl p-6 shadow-lg shadow-purple-200 mb-6 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-10 -mb-10 blur-2xl"></div>

                <p className="text-purple-100 text-xs font-medium uppercase tracking-widest mb-2 opacity-80">Countdown to the Big Day</p>
                <div className="flex items-baseline justify-center gap-1.5 relative z-10">
                    <h2 className="text-5xl font-light tracking-tight">{s.daysToGo ?? 0}</h2>
                    <span className="text-lg font-light opacity-80">Days</span>
                </div>
                <p className="text-white/80 text-xs mt-4 inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                    {s.weddingDate ?? 'Date not set'}
                </p>
            </div>

            {/* Quick Stats Grid - Minimalist */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Total Guests</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-semibold text-gray-800">{s.totalWithPlusOnes ?? 0}</span>
                        <span className="text-xs text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded">{s.confirmedGuests ?? 0} OK</span>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Budget Used</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-lg font-semibold text-gray-800">{formatCurrency(s.budgetUsed)}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1 mt-2">
                        <div className="bg-purple-500 h-1 rounded-full" style={{ width: `${s.budgetPercent ?? 0}%` }}></div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Tasks Done</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-semibold text-gray-800">{s.completedTasks ?? 0}</span>
                        <span className="text-xs text-gray-400">/ {s.totalTasks}</span>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Vendors</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-semibold text-gray-800">{(s.vendors || []).length}</span>
                        <span className="text-xs text-gray-400">Hired</span>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="flex justify-between items-center mb-3">
                <h3 className="text-gray-800 font-bold text-lg">Recent Updates</h3>
                <Link href="/checklist" className="text-purple-600 text-xs font-semibold">See All</Link>
            </div>

            <div className="space-y-3 mb-6">
                {(s.recentChecklists || []).length === 0 ? (
                    <div className="bg-white p-4 rounded-xl text-center text-gray-400 text-sm border border-dashed border-gray-200">
                        No recent activity.
                    </div>
                ) : (
                    (s.recentChecklists || []).slice(0, 3).map((item) => (
                        <div key={item.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.status === 'Completed' ? 'bg-green-100 text-green-600' :
                                    item.status === 'Overdue' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                                    }`}>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-gray-800 truncate">{item.title}</p>
                                    <p className="text-xs text-gray-500">{item.time}</p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Quick Actions (Optional) */}
            <div className="grid grid-cols-2 gap-3">
                <Link href="/checklist" className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    New Task
                </Link>
                <Link href="/guests" className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
                    Add Guest
                </Link>
            </div>

        </BrideMobileLayout>
    );
}
