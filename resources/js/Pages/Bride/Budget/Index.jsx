import { Head } from '@inertiajs/react';
import BrideLayout from '@/Layouts/BrideLayout';

export default function Index({ budgetItems, budgetTotal }) {
    const totalEstimated = budgetItems.reduce((sum, item) => sum + parseFloat(item.estimated_cost || 0), 0);
    const totalActual = budgetItems.reduce((sum, item) => sum + parseFloat(item.actual_cost || 0), 0);
    const totalPaid = budgetItems.reduce((sum, item) => sum + parseFloat(item.paid_amount || 0), 0);
    const remaining = parseFloat(budgetTotal || 0) - totalPaid;
    const percentUsed = budgetTotal > 0 ? Math.round((totalPaid / budgetTotal) * 100) : 0;

    const statusBadge = {
        pending: 'bg-yellow-50 text-yellow-600',
        approved: 'bg-blue-50 text-blue-600',
        paid: 'bg-green-50 text-green-600',
        cancelled: 'bg-red-50 text-red-600',
    };

    const formatCurrency = (val) => {
        return 'Rp ' + parseFloat(val || 0).toLocaleString('id-ID');
    };

    return (
        <BrideLayout>
            <Head title="Budget" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Budget Overview</h2>
                <p className="text-gray-500 text-sm">Track your wedding expenses and stay within budget.</p>
            </div>

            {/* Budget Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 text-white">
                    <p className="text-sm text-purple-200 mb-1">Total Budget</p>
                    <p className="text-2xl font-bold">{formatCurrency(budgetTotal)}</p>
                    <div className="mt-4 bg-white/20 rounded-full h-2">
                        <div className="bg-white rounded-full h-2 transition-all duration-500" style={{ width: `${Math.min(percentUsed, 100)}%` }}></div>
                    </div>
                    <p className="text-xs text-purple-200 mt-2">{percentUsed}% used</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Estimated Cost</p>
                    <p className="text-2xl font-bold text-gray-800">{formatCurrency(totalEstimated)}</p>
                    <p className="text-xs text-gray-400 mt-2">From {budgetItems.length} items</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Total Paid</p>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
                    <p className="text-xs text-gray-400 mt-2">Confirmed payments</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Remaining</p>
                    <p className={`text-2xl font-bold ${remaining >= 0 ? 'text-blue-600' : 'text-red-600'}`}>{formatCurrency(remaining)}</p>
                    <p className="text-xs text-gray-400 mt-2">{remaining >= 0 ? 'Still available' : 'Over budget!'}</p>
                </div>
            </div>

            {/* Budget Items Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800">Budget Items</h3>
                    <p className="text-sm text-gray-500">Managed by your Wedding Organizer</p>
                </div>

                {budgetItems.length === 0 ? (
                    <div className="p-16 text-center text-gray-400">
                        <svg className="w-16 h-16 mx-auto mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p>No budget items yet.</p>
                        <p className="text-sm mt-1">Your Wedding Organizer will manage your budget items.</p>
                    </div>
                ) : (
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Item</th>
                                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Estimated</th>
                                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actual</th>
                                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Paid</th>
                                <th className="text-center px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {budgetItems.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-gray-800">{item.name}</p>
                                        {item.notes && <p className="text-xs text-gray-400 mt-0.5">{item.notes}</p>}
                                    </td>
                                    <td className="px-6 py-4 text-right text-sm text-gray-600">{formatCurrency(item.estimated_cost)}</td>
                                    <td className="px-6 py-4 text-right text-sm text-gray-600">{formatCurrency(item.actual_cost)}</td>
                                    <td className="px-6 py-4 text-right text-sm font-medium text-gray-800">{formatCurrency(item.paid_amount)}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge[item.status] || 'bg-gray-100 text-gray-600'}`}>
                                            {item.status ? item.status.charAt(0).toUpperCase() + item.status.slice(1) : 'Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="bg-gray-50 border-t-2 border-gray-200">
                            <tr>
                                <td className="px-6 py-4 font-bold text-gray-800">Total</td>
                                <td className="px-6 py-4 text-right font-bold text-gray-800">{formatCurrency(totalEstimated)}</td>
                                <td className="px-6 py-4 text-right font-bold text-gray-800">{formatCurrency(totalActual)}</td>
                                <td className="px-6 py-4 text-right font-bold text-green-600">{formatCurrency(totalPaid)}</td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                )}
            </div>
        </BrideLayout>
    );
}
