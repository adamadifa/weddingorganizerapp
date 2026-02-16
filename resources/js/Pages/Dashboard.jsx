import { Head, Link } from '@inertiajs/react';
import BrideLayout from '@/Layouts/BrideLayout';

export default function Dashboard({ stats }) {
    const s = stats || {};

    const formatCurrency = (val) => {
        const num = parseFloat(val || 0);
        if (num >= 1000000) return 'Rp ' + (num / 1000000).toFixed(1) + 'jt';
        if (num >= 1000) return 'Rp ' + (num / 1000).toFixed(0) + 'rb';
        return 'Rp ' + num.toLocaleString('id-ID');
    };

    // Chart helpers
    const maxExpense = Math.max(...(s.monthlyExpenses || []).map(e => e.amount), 1);

    // Budget category colors & chart
    const categoryColors = ['#8b5cf6', '#ec4899', '#f97316', '#22c55e', '#3b82f6'];
    const categories = Object.entries(s.budgetByCategory || {});
    const categoryTotal = categories.reduce((sum, [, val]) => sum + parseFloat(val), 0) || 1;

    // Build conic gradient
    let conicParts = [];
    let currentPct = 0;
    categories.forEach(([name, val], i) => {
        const pct = (parseFloat(val) / categoryTotal) * 100;
        conicParts.push(`${categoryColors[i % categoryColors.length]} ${currentPct}% ${currentPct + pct}%`);
        currentPct += pct;
    });
    const conicGradient = conicParts.length > 0
        ? `conic-gradient(${conicParts.join(', ')})`
        : 'conic-gradient(#e5e7eb 0% 100%)';

    // Status colors for checklist
    const statusColorMap = {
        'Completed': 'text-green-500 bg-green-50',
        'In Progress': 'text-orange-500 bg-orange-50',
        'Overdue': 'text-red-500 bg-red-50',
    };

    return (
        <BrideLayout>
            <Head title="Dashboard" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard / Overview</h2>
                <p className="text-gray-500 text-sm">Welcome back! Here's what's happening with your wedding planning.</p>
            </div>

            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Card 1: Guest Count */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Guests</p>
                            <h3 className="text-3xl font-bold text-gray-800 mt-2">{s.totalWithPlusOnes ?? 0}</h3>
                        </div>
                        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-green-500 bg-green-50 px-2 py-0.5 rounded-full font-medium flex items-center">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            {s.confirmedGuests ?? 0}
                        </span>
                        <span className="text-gray-400 ml-2">Confirmed ({s.rsvpRate ?? 0}%)</span>
                    </div>
                </div>

                {/* Card 2: Days Left */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Days to Go</p>
                            <h3 className="text-3xl font-bold text-gray-800 mt-2">{s.daysToGo ?? '—'}</h3>
                        </div>
                        <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-gray-400">{s.weddingDate ?? 'Not set'}</span>
                    </div>
                </div>

                {/* Card 3: Tasks Completed */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Tasks Done</p>
                            <h3 className="text-3xl font-bold text-gray-800 mt-2">{s.taskProgress ?? 0}%</h3>
                        </div>
                        <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                        </div>
                    </div>
                    <div className="mt-4">
                        <div className="w-full bg-gray-100 rounded-full h-1.5">
                            <div className="bg-orange-500 h-1.5 rounded-full transition-all duration-700" style={{ width: `${s.taskProgress ?? 0}%` }}></div>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{s.completedTasks ?? 0} of {s.totalTasks ?? 0} tasks</p>
                    </div>
                </div>

                {/* Card 4: Budget Used */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Budget Used</p>
                            <h3 className="text-3xl font-bold text-gray-800 mt-2">{formatCurrency(s.budgetUsed)}</h3>
                        </div>
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-gray-400">Total: {formatCurrency(s.budgetTotal)} ({s.budgetPercent ?? 0}%)</span>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Bar Chart: Monthly Expenses */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Expense History</h3>
                    </div>
                    <div className="h-64 flex items-end justify-between space-x-2">
                        {(s.monthlyExpenses || []).map((item, i) => {
                            const h = maxExpense > 0 ? (item.amount / maxExpense) * 100 : 0;
                            return (
                                <div key={i} className="w-full bg-purple-50 hover:bg-purple-100 rounded-t-lg relative group transition-all duration-300 h-full">
                                    <div className="absolute bottom-0 w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg transition-all duration-500" style={{ height: `${Math.max(h, 2)}%` }}></div>
                                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition duration-200 whitespace-nowrap">
                                        Rp {parseFloat(item.amount).toLocaleString('id-ID')}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-gray-400 font-medium">
                        {(s.monthlyExpenses || []).map((item, i) => (
                            <span key={i}>{item.month}</span>
                        ))}
                    </div>
                </div>

                {/* Donut Chart: Budget Distribution */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center relative">
                    <div className="w-full flex justify-between items-center mb-4 absolute top-6 px-6">
                        <h3 className="text-lg font-bold text-gray-800">Budget Split</h3>
                        <Link href="/budget" className="text-purple-600 text-sm font-semibold hover:underline">View All</Link>
                    </div>

                    <div className="relative w-48 h-48 mt-8">
                        <div className="w-full h-full rounded-full" style={{ background: conicGradient }}></div>
                        <div className="absolute inset-0 m-auto w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center">
                            <p className="text-lg font-bold text-gray-800">{s.budgetPercent ?? 0}%</p>
                            <p className="text-xs text-gray-400">Used</p>
                        </div>
                    </div>

                    <div className="w-full mt-8 space-y-3">
                        {categories.map(([name, val], i) => {
                            const pct = Math.round((parseFloat(val) / categoryTotal) * 100);
                            return (
                                <div key={name} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center">
                                        <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: categoryColors[i % categoryColors.length] }}></span>
                                        <span className="text-gray-600">{name}</span>
                                    </div>
                                    <span className="font-bold text-gray-800">{pct}%</span>
                                </div>
                            );
                        })}
                        {categories.length === 0 && (
                            <p className="text-center text-gray-400 text-sm">No budget data yet</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Recent Checklist Items</h3>
                        <Link href="/checklist" className="text-purple-600 text-sm font-semibold hover:underline">View All</Link>
                    </div>
                    <div className="space-y-6">
                        {(s.recentChecklists || []).length === 0 ? (
                            <p className="text-center text-gray-400 text-sm py-8">No checklist items yet. <Link href="/checklist" className="text-purple-600 hover:underline">Add some!</Link></p>
                        ) : (
                            (s.recentChecklists || []).map((item) => (
                                <div key={item.id} className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${statusColorMap[item.status] || 'text-gray-500 bg-gray-50'} mr-4`}>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-800">{item.title}</p>
                                            <p className="text-xs text-gray-500">{item.status}</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400 font-medium">{item.time}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Vendor Contacts */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Primary Vendors</h3>
                        <Link href="/vendors" className="text-purple-600 text-sm font-semibold hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {(s.vendors || []).length === 0 ? (
                            <p className="text-center text-gray-400 text-sm py-8">No vendors assigned yet.</p>
                        ) : (
                            (s.vendors || []).map((vendor, i) => (
                                <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition">
                                    <div className="flex items-center">
                                        <img src={vendor.img} alt={vendor.name} className="w-10 h-10 rounded-full mr-3" />
                                        <div>
                                            <p className="text-sm font-bold text-gray-800">{vendor.name}</p>
                                            <p className="text-xs text-gray-500">{vendor.category}</p>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="p-2 bg-white border border-gray-200 rounded-full text-gray-400 hover:text-purple-600 hover:border-purple-200 transition">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                        </button>
                                        <button className="p-2 bg-white border border-gray-200 rounded-full text-gray-400 hover:text-purple-600 hover:border-purple-200 transition">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

        </BrideLayout>
    );
}
