import React, { useState } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Budget({ wedding, budgetItems, stats }) {
    const { success } = usePage().props;
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Form for Create/Edit
    const { data, setData, post, put, delete: destroy, processing, errors, reset } = useForm({
        name: '',
        estimated_cost: '',
        actual_cost: '',
        paid_amount: '',
        status: 'unpaid',
        notes: '',
    });

    const openCreateModal = () => {
        setEditingItem(null);
        reset();
        setIsCreateModalOpen(true);
    };

    const openEditModal = (item) => {
        setEditingItem(item);
        setData({
            name: item.name,
            estimated_cost: item.estimated_cost,
            actual_cost: item.actual_cost || '',
            paid_amount: item.paid_amount || '',
            status: item.status,
            notes: item.notes || '',
        });
        setIsCreateModalOpen(true);
    };

    const closeCreateModal = () => {
        setIsCreateModalOpen(false);
        reset();
    };

    const submitItem = (e) => {
        e.preventDefault();
        if (editingItem) {
            put(route('wo.budget.update', editingItem.id), {
                onSuccess: () => closeCreateModal(),
            });
        } else {
            post(route('wo.weddings.budget.store', wedding.id), {
                onSuccess: () => closeCreateModal(),
            });
        }
    };

    const deleteItem = (item) => {
        if (confirm('Are you sure you want to delete this budget item?')) {
            router.delete(route('wo.budget.destroy', item.id));
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount || 0);
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title={`Manage Budget - ${wedding.bride_name} & ${wedding.groom_name}`} />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {wedding.bride_name} & {wedding.groom_name}
                    </h2>
                    <p className="text-gray-500 text-sm">Manage wedding budget.</p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition font-medium text-sm"
                >
                    Add Budget Item
                </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8">
                    <Link
                        href={route('wo.weddings.edit', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Settings
                    </Link>
                    <Link
                        href={route('wo.weddings.checklists.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Checklist
                    </Link>
                    <Link
                        href={route('wo.weddings.timeline.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Timeline
                    </Link>
                    <Link
                        href={route('wo.weddings.guests.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Guests
                    </Link>
                    <Link
                        href={route('wo.weddings.budget.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-blue-500 text-blue-600"
                    >
                        Budget
                    </Link>
                    <Link
                        href={route('wo.weddings.vendors.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Vendors
                    </Link>
                </nav>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Total Budget</p>
                    <p className="text-2xl font-bold text-gray-800">{formatCurrency(stats.total_budget)}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Actual Cost</p>
                    <p className={`text-2xl font-bold ${stats.actual_cost > stats.total_budget ? 'text-red-500' : 'text-blue-600'}`}>
                        {formatCurrency(stats.actual_cost)}
                    </p>
                    <p className="text-xs text-gray-400">Est: {formatCurrency(stats.estimated_cost)}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Paid Amount</p>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.paid_amount)}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Remaining Balance</p>
                    <p className="text-2xl font-bold text-gray-800">{formatCurrency(stats.balance)}</p>
                </div>
            </div>

            {success && (
                <div className="mb-4 bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
                    {success}
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                            <th className="p-4 font-semibold">Item Name</th>
                            <th className="p-4 font-semibold">Estimated</th>
                            <th className="p-4 font-semibold">Actual</th>
                            <th className="p-4 font-semibold">Paid</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-100">
                        {budgetItems.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-gray-500">
                                    No budget items found. Start by adding one.
                                </td>
                            </tr>
                        ) : (
                            budgetItems.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition">
                                    <td className="p-4">
                                        <div className="font-medium text-gray-900">{item.name}</div>
                                        {item.notes && <div className="text-xs text-gray-500 mt-1">{item.notes}</div>}
                                    </td>
                                    <td className="p-4 text-gray-600">{formatCurrency(item.estimated_cost)}</td>
                                    <td className="p-4 text-gray-600">{formatCurrency(item.actual_cost)}</td>
                                    <td className="p-4 text-gray-600">{formatCurrency(item.paid_amount)}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold
                                            ${item.status === 'paid' ? 'bg-green-100 text-green-700' : ''}
                                            ${item.status === 'partial' ? 'bg-yellow-100 text-yellow-700' : ''}
                                            ${item.status === 'unpaid' ? 'bg-red-100 text-red-700' : ''}
                                        `}>
                                            {item.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right space-x-2">
                                        <button
                                            onClick={() => openEditModal(item)}
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteItem(item)}
                                            className="text-red-500 hover:text-red-700 font-medium"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create/Edit Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">{editingItem ? 'Edit Budget Item' : 'Add Budget Item'}</h3>
                        <form onSubmit={submitItem} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    required
                                />
                                {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Cost</label>
                                    <input
                                        type="number"
                                        value={data.estimated_cost}
                                        onChange={e => setData('estimated_cost', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Actual Cost</label>
                                    <input
                                        type="number"
                                        value={data.actual_cost}
                                        onChange={e => setData('actual_cost', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Paid Amount</label>
                                    <input
                                        type="number"
                                        value={data.paid_amount}
                                        onChange={e => setData('paid_amount', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        value={data.status}
                                        onChange={e => setData('status', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                    >
                                        <option value="unpaid">Unpaid</option>
                                        <option value="partial">Partial</option>
                                        <option value="paid">Paid</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                                <textarea
                                    value={data.notes}
                                    onChange={e => setData('notes', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    rows="2"
                                />
                            </div>

                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={closeCreateModal}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-75"
                                >
                                    {editingItem ? 'Update' : 'Add Item'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
