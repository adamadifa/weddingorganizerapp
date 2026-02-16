import React, { useMemo } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';
import { Bar } from 'react-chartjs-2';
import Swal from 'sweetalert2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function Index({ stats, recentTransactions, monthlyStats }) {
    const { success } = usePage().props;

    const deleteTransaction = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('wo.finances.destroy', id), {
                    preserveScroll: true,
                });
            }
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount || 0);
    };

    const chartData = useMemo(() => {
        return {
            labels: monthlyStats.map(stat => stat.month),
            datasets: [
                {
                    label: 'Income',
                    data: monthlyStats.map(stat => stat.income),
                    backgroundColor: 'rgba(34, 197, 94, 0.5)', // Green
                    borderColor: 'rgb(34, 197, 94)',
                    borderWidth: 1,
                },
                {
                    label: 'Expense',
                    data: monthlyStats.map(stat => stat.expense),
                    backgroundColor: 'rgba(239, 68, 68, 0.5)', // Red
                    borderColor: 'rgb(239, 68, 68)',
                    borderWidth: 1,
                },
            ],
        };
    }, [monthlyStats]);

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
            }
        }
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="Finance Dashboard" />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Finance Overview</h2>
                    <p className="text-gray-500 text-sm">Monitor your income and expenses.</p>
                </div>
                <div>
                    <Link
                        href={route('wo.finances.create')}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow-sm hover:bg-purple-700 transition font-medium text-sm"
                    >
                        Add Transaction
                    </Link>
                </div>
            </div>

            {success && (
                <div className="mb-4 bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
                    {success}
                </div>
            )}

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Income</p>
                        <span className="p-2 rounded-full bg-green-100 text-green-600">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11l5-5m0 0l5 5m-5-5v12"></path></svg>
                        </span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{formatCurrency(stats.total_income)}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Expenses</p>
                        <span className="p-2 rounded-full bg-red-100 text-red-600">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 13l-5 5m0 0l-5-5m5 5V6"></path></svg>
                        </span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{formatCurrency(stats.total_expense)}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Net Balance</p>
                        <span className={`p-2 rounded-full ${stats.balance >= 0 ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </span>
                    </div>
                    <p className={`text-3xl font-bold ${stats.balance >= 0 ? 'text-gray-900' : 'text-red-500'}`}>{formatCurrency(stats.balance)}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Financial Performance</h3>
                    <div className="relative h-80 w-full">
                        <Bar options={chartOptions} data={chartData} />
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800">Recent Transactions</h3>
                        {recentTransactions.length > 10 && (
                            <Link href="#" className="text-sm text-purple-600 hover:text-purple-800 font-medium">View All</Link>
                        )}
                    </div>

                    <div className="space-y-4">
                        {recentTransactions.length === 0 ? (
                            <p className="text-gray-500 text-sm text-center py-4">No transactions yet.</p>
                        ) : (
                            recentTransactions.map(transaction => (
                                <div key={transaction.id} className="group flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition border border-gray-50">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${transaction.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                            {transaction.type === 'income' ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11l5-5m0 0l5 5m-5-5v12"></path></svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 13l-5 5m0 0l-5-5m5 5V6"></path></svg>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-800 truncate w-24 md:w-32">
                                                {transaction.wedding ? (transaction.wedding.title || `${transaction.wedding.partner_1_name} & ${transaction.wedding.partner_2_name}`) : (transaction.budgetItem?.name || 'Unknown')}
                                            </p>
                                            <p className="text-xs text-gray-500">{new Date(transaction.transaction_date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className={`font-bold text-sm ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                            {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                                        </div>
                                        <div className="hidden group-hover:flex items-center gap-1">
                                            <Link
                                                href={route('wo.finances.edit', transaction.id)}
                                                className="p-1 text-gray-400 hover:text-purple-600 transition"
                                                title="Edit"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                            </Link>
                                            <button
                                                onClick={() => deleteTransaction(transaction.id)}
                                                className="p-1 text-gray-400 hover:text-red-600 transition"
                                                title="Delete"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
