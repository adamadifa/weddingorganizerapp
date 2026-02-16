import React, { useState, useMemo } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Vendor({ wedding, assignedVendors, availableVendors, categories }) {
    const { success, error } = usePage().props;
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Form for Assigning Vendor
    const { data, setData, post, processing, errors, reset } = useForm({
        vendor_id: '',
        estimated_cost: '',
        notes: '',
    });

    const openAssignModal = () => {
        reset();
        setIsAssignModalOpen(true);
    };

    const closeAssignModal = () => {
        setIsAssignModalOpen(false);
        reset();
    };

    const submitAssign = (e) => {
        e.preventDefault();
        post(route('wo.weddings.vendors.store', wedding.id), {
            onSuccess: () => closeAssignModal(),
        });
    };

    const unassignVendor = (item) => {
        if (confirm(`Are you sure you want to unassign ${item.vendor?.name || 'this vendor'}? This will remove the budget item.`)) {
            router.delete(route('wo.weddings.vendors.destroy', item.id));
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount || 0);
    };

    // Filter available vendors by category if selected
    const filteredAvailableVendors = useMemo(() => {
        if (selectedCategory === 'All') return availableVendors;
        return availableVendors.filter(v => v.category === selectedCategory);
    }, [availableVendors, selectedCategory]);

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title={`Manage Vendors - ${wedding.bride_name} & ${wedding.groom_name}`} />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {wedding.bride_name} & {wedding.groom_name}
                    </h2>
                    <p className="text-gray-500 text-sm">Manage assigned vendors.</p>
                </div>
                <button
                    onClick={openAssignModal}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition font-medium text-sm"
                >
                    Assign Vendor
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
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Budget
                    </Link>
                    <Link
                        href={route('wo.weddings.vendors.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-blue-500 text-blue-600"
                    >
                        Vendors
                    </Link>
                </nav>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Assigned Vendors</p>
                    <p className="text-2xl font-bold text-gray-800">{assignedVendors.length}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Total Vendor Budget</p>
                    <p className="text-2xl font-bold text-blue-600">
                        {formatCurrency(assignedVendors.reduce((acc, curr) => acc + Number(curr.estimated_cost), 0))}
                    </p>
                </div>
            </div>

            {success && (
                <div className="mb-4 bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
                    {success}
                </div>
            )}
            {error && (
                <div className="mb-4 bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {assignedVendors.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-2">
                                <span className="inline-block px-2 py-1 text-xs font-semibold rounded bg-purple-100 text-purple-700">
                                    {item.vendor?.category || 'Uncategorized'}
                                </span>
                                <button
                                    onClick={() => unassignVendor(item)}
                                    className="text-gray-400 hover:text-red-500"
                                    title="Unassign"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{item.vendor?.name}</h3>
                            <div className="text-sm text-gray-500 mb-3 space-y-1">
                                {item.vendor?.contact_phone && <div className="flex items-center"><svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>{item.vendor.contact_phone}</div>}
                                {item.vendor?.contact_email && <div className="flex items-center"><svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>{item.vendor.contact_email}</div>}
                            </div>
                        </div>
                        <div className="pt-4 border-t border-gray-100 mt-4">
                            <div className="flex justify-between items-center text-sm mb-2">
                                <span className="text-gray-500">Estimated Cost</span>
                                <span className="font-semibold text-gray-800">{formatCurrency(item.estimated_cost)}</span>
                            </div>
                            <div className="text-xs text-gray-400 italic">
                                {item.notes || 'No notes'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {assignedVendors.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-sm mt-6">
                    <p className="text-gray-500 text-lg">No vendors assigned yet.</p>
                    <button onClick={openAssignModal} className="mt-4 text-blue-600 hover:text-blue-800 font-medium">Assign a vendor now</button>
                </div>
            )}

            {/* Assign Modal */}
            {isAssignModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Assign Vendor</h3>
                        <form onSubmit={submitAssign} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Filter Category</label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedCategory('All')}
                                        className={`px-3 py-1 text-xs rounded-full border ${selectedCategory === 'All' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200'}`}
                                    >
                                        All
                                    </button>
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setSelectedCategory(cat)}
                                            className={`px-3 py-1 text-xs rounded-full border ${selectedCategory === cat ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select Vendor</label>
                                <select
                                    value={data.vendor_id}
                                    onChange={e => {
                                        const val = e.target.value;
                                        setData(prev => ({ ...prev, vendor_id: val }));
                                        // Auto-fill estimated cost if not set?
                                        const v = availableVendors.find(vend => vend.id == val);
                                        if (v) {
                                            setData(prev => ({
                                                ...prev,
                                                vendor_id: val,
                                                estimated_cost: v.default_price || '',
                                            }));
                                        }
                                    }}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                    required
                                >
                                    <option value="">Choose a Vendor...</option>
                                    {filteredAvailableVendors.map(vendor => (
                                        <option key={vendor.id} value={vendor.id}>
                                            {vendor.name} - {vendor.category}
                                        </option>
                                    ))}
                                </select>
                                {errors.vendor_id && <div className="text-red-500 text-xs mt-1">{errors.vendor_id}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Cost</label>
                                <input
                                    type="number"
                                    value={data.estimated_cost}
                                    onChange={e => setData('estimated_cost', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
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
                                    onClick={closeAssignModal}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-75"
                                >
                                    Assign
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
