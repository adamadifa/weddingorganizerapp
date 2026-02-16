import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import BrideMobileLayout from '@/Layouts/BrideMobileLayout';

export default function BudgetMobile({ budgetItems, budgetTotal }) {
    const [filter, setFilter] = useState('all');

    const totalEstimated = budgetItems.reduce((sum, item) => sum + parseFloat(item.estimated_cost || 0), 0);
    const totalActual = budgetItems.reduce((sum, item) => sum + parseFloat(item.actual_cost || 0), 0);
    const totalPaid = budgetItems.reduce((sum, item) => sum + parseFloat(item.paid_amount || 0), 0);
    const remaining = parseFloat(budgetTotal || 0) - totalActual; // Remaining based on actual usage

    // Percentages
    const percentUsed = budgetTotal > 0 ? Math.min(Math.round((totalActual / budgetTotal) * 100), 100) : 0;
    const percentPaid = budgetTotal > 0 ? Math.min(Math.round((totalPaid / budgetTotal) * 100), 100) : 0;

    const formatCurrency = (val) => {
        return 'Rp ' + parseFloat(val || 0).toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    };

    const statusConfig = {
        pending: { color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100' },
        paid: { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
        unpaid: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' }, // custom logic maybe
        partial: { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    };

    const getStatus = (item) => {
        if (item.paid_amount >= item.actual_cost && item.actual_cost > 0) return 'paid';
        if (item.paid_amount > 0) return 'partial';
        return 'pending';
    };

    const filteredItems = budgetItems.filter(item => {
        if (filter === 'all') return true;
        return getStatus(item) === filter;
    });

    return (
        <BrideMobileLayout title="Budget Tracker">
            <Head title="Budget" />

            {/* Main Budget Card - Solid Purple with Standard Rounded */}
            <div className="bg-purple-600 rounded-2xl p-6 mx-2 mt-2 mb-6 text-white shadow-xl shadow-purple-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-10 -mt-10 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-10 -mb-10 blur-3xl"></div>

                <div className="relative z-10">
                    <p className="text-purple-100 text-xs font-medium uppercase tracking-widest mb-1 opacity-90">Total Budget</p>
                    <h2 className="text-3xl font-bold mb-4 tracking-tight text-white">{formatCurrency(budgetTotal)}</h2>

                    {/* Progress Bar */}
                    <div className="mb-2">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-purple-100 opacity-90">Actual Spend</span>
                            <span className="text-white font-bold">{percentUsed}%</span>
                        </div>
                        {/* High Contrast Progress Bar Track */}
                        <div className="h-2 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                            <div className="h-full bg-white rounded-full transition-all duration-1000 ease-out shadow-sm" style={{ width: `${percentUsed}%` }}></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/20">
                        <div>
                            <p className="text-xs text-purple-100 mb-1 opacity-90">Actual Cost</p>
                            <p className="text-lg font-bold text-white">{formatCurrency(totalActual)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-purple-100 mb-1 opacity-90">Paid So Far</p>
                            <p className="text-lg font-bold text-green-300">{formatCurrency(totalPaid)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Chips */}
            <div className="flex gap-2 mb-6 overflow-x-auto px-4 -mx-4 pb-2 scrollbar-hide">
                {['all', 'paid', 'partial', 'pending'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${filter === f ? 'bg-gray-900 text-white border-gray-900 shadow-md' : 'bg-white text-gray-600 border-gray-200 shadow-sm'
                            }`}
                    >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            {/* Budget Items List */}
            <div className="space-y-3 pb-24 px-2">
                {filteredItems.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <p className="text-gray-500 text-sm">No items found</p>
                    </div>
                ) : (
                    filteredItems.map((item) => {
                        const status = getStatus(item);
                        const style = statusConfig[status];

                        return (
                            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-800 text-sm mb-0.5">{item.name}</h3>
                                        {item.notes && <p className="text-[10px] text-gray-400 truncate">{item.notes}</p>}
                                    </div>
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${style.bg} ${style.color} ${style.border}`}>
                                        {status}
                                    </span>
                                </div>

                                <div className="flex items-end justify-between pt-2 border-t border-gray-50 mt-1">
                                    <div>
                                        <p className="text-[10px] text-gray-400">Estimated</p>
                                        <p className="text-xs font-medium text-gray-500">{formatCurrency(item.estimated_cost)}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-gray-400">Actual / Paid</p>
                                        <div className="flex items-baseline gap-1 justify-end">
                                            <span className="text-sm font-bold text-gray-800">{formatCurrency(item.actual_cost)}</span>
                                            <span className="text-[10px] text-gray-400">/</span>
                                            <span className="text-xs font-bold text-green-600">{formatCurrency(item.paid_amount)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

        </BrideMobileLayout>
    );
}
