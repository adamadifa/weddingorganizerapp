import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Dashboard({ stats, recent_weddings, revenue_history }) {
    // Fallback for safety
    const s = stats || {
        active_weddings: 0,
        total_vendors: 0,
        total_clients: 0,
        monthly_income: 0,
        income: 0,
        expense: 0,
        revenue: 0,
    };

    const recentWeddings = recent_weddings || [];
    const revenueHistory = revenue_history || [];

    const formatCurrency = (val) => {
        return 'Rp ' + (val || 0).toLocaleString('id-ID');
    };

    const menuItems = WOMenu;

    const maxRev = Math.max(...revenueHistory.map(r => r.amount), 1);

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="WO Dashboard" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard / Overview</h2>
                <p className="text-gray-500 text-sm">Welcome back, Organizer! Here is your business overview.</p>
            </div>

            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Active Weddings */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Active Weddings</p>
                            <h3 className="text-3xl font-bold text-gray-800 mt-2">{s.active_weddings}</h3>
                        </div>
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        </div>
                    </div>
                </div>

                {/* Total Clients */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Projects</p>
                            <h3 className="text-3xl font-bold text-gray-800 mt-2">{s.total_clients}</h3>
                        </div>
                        <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        </div>
                    </div>
                </div>

                {/* Total Balance (Revenue) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Balance</p>
                            <h3 className={`text-2xl font-bold mt-2 ${s.revenue >= 0 ? 'text-green-600' : 'text-red-500'}`}>{formatCurrency(s.revenue)}</h3>
                        </div>
                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                    </div>
                    <div className="mt-2 text-xs text-gray-400">
                        In: <span className="text-green-600">{formatCurrency(s.income)}</span> • Out: <span className="text-red-500">{formatCurrency(s.expense)}</span>
                    </div>
                </div>

                {/* Monthly Income */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Income (This Month)</p>
                            <h3 className="text-2xl font-bold text-gray-800 mt-2">{formatCurrency(s.monthly_income)}</h3>
                        </div>
                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Revenue Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Revenue History (6 Months)</h3>
                    <div className="h-64 flex items-end justify-between space-x-4">
                        {revenueHistory.length > 0 ? revenueHistory.map((item, i) => {
                            const h = maxRev > 0 ? (Math.abs(item.amount) / maxRev) * 100 : 0;
                            const isNegative = item.amount < 0;
                            return (
                                <div key={i} className="w-full bg-blue-50 rounded-t-lg relative group h-full flex flex-col justify-end">
                                    <div
                                        className={`w-full ${isNegative ? 'bg-red-400' : 'bg-blue-500'} rounded-t-lg hover:opacity-80 transition-all duration-300`}
                                        style={{ height: `${Math.max(h, 5)}%` }}
                                    ></div>
                                    <div className="text-center text-xs text-gray-500 mt-2">{item.month}</div>
                                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-10">
                                        {formatCurrency(item.amount)}
                                    </div>
                                </div>
                            );
                        }) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                                No financial data available.
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Weddings */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Recent Weddings</h3>
                        <Link href="/wo/weddings" className="text-blue-600 text-sm font-semibold hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {recentWeddings.length > 0 ? recentWeddings.map((w, i) => (
                            <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm mr-3">
                                        {w.couple.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-800">{w.couple}</p>
                                        <p className="text-xs text-gray-500">{w.date}</p>
                                    </div>
                                </div>
                                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                                    {w.status}
                                </span>
                            </div>
                        )) : (
                            <div className="text-gray-500 text-sm py-4">No recent weddings.</div>
                        )}
                    </div>
                </div>
            </div>

        </AppLayout>
    );
}
