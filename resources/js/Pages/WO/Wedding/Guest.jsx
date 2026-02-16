import React, { useState } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Guest({ wedding, guests, stats, filters }) {
    const { success } = usePage().props;
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingGuest, setEditingGuest] = useState(null);
    const [searchQuery, setSearchQuery] = useState(filters.search || '');

    // Form for Create/Edit
    const { data, setData, post, put, delete: destroy, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        group: 'Family',
        rsvp_status: 'pending',
        plus_ones: 0,
        notes: '',
    });

    const openCreateModal = () => {
        setEditingGuest(null);
        reset();
        setIsCreateModalOpen(true);
    };

    const openEditModal = (guest) => {
        setEditingGuest(guest);
        setData({
            name: guest.name,
            phone: guest.phone || '',
            email: guest.email || '',
            group: guest.group || 'Family',
            rsvp_status: guest.rsvp_status,
            plus_ones: guest.plus_ones || 0,
            notes: guest.notes || '',
        });
        setIsCreateModalOpen(true);
    };

    const closeCreateModal = () => {
        setIsCreateModalOpen(false);
        reset();
    };

    const submitGuest = (e) => {
        e.preventDefault();
        if (editingGuest) {
            put(route('wo.guests.update', editingGuest.id), {
                onSuccess: () => closeCreateModal(),
            });
        } else {
            post(route('wo.weddings.guests.store', wedding.id), {
                onSuccess: () => closeCreateModal(),
            });
        }
    };

    const deleteGuest = (guest) => {
        if (confirm('Are you sure you want to delete this guest?')) {
            router.delete(route('wo.guests.destroy', guest.id));
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('wo.weddings.guests.index', wedding.id), { search: searchQuery }, { preserveState: true });
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title={`Manage Guests - ${wedding.bride_name} & ${wedding.groom_name}`} />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {wedding.bride_name} & {wedding.groom_name}
                    </h2>
                    <p className="text-gray-500 text-sm">Manage guest list.</p>
                </div>
                <div className="flex space-x-3">
                    {/* Export Button could go here */}
                    <button
                        onClick={openCreateModal}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition font-medium text-sm"
                    >
                        Add Guest
                    </button>
                </div>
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
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-blue-500 text-blue-600"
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
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Vendors
                    </Link>
                </nav>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Total Invited</p>
                    <p className="text-2xl font-bold text-gray-800">{stats.invited} / {stats.total}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Confirmed</p>
                    <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
                    <p className="text-xs text-gray-400">Total Pax: {stats.attendance_count}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Pending</p>
                    <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-xs uppercase font-semibold">Declined</p>
                    <p className="text-2xl font-bold text-red-600">{stats.declined}</p>
                </div>
            </div>

            {success && (
                <div className="mb-4 bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
                    {success}
                </div>
            )}

            {/* Search */}
            <div className="mb-4">
                <form onSubmit={handleSearch} className="flex">
                    <input
                        type="text"
                        placeholder="Search guest name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full md:w-1/3 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <button type="submit" className="ml-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                        Search
                    </button>
                </form>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                            <th className="p-4 font-semibold">Guest</th>
                            <th className="p-4 font-semibold">Group</th>
                            <th className="p-4 font-semibold">Plus Ones</th>
                            <th className="p-4 font-semibold">RSVP</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-100">
                        {guests.data.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-gray-500">
                                    No guests found. Start by adding one.
                                </td>
                            </tr>
                        ) : (
                            guests.data.map((guest) => (
                                <tr key={guest.id} className="hover:bg-gray-50 transition">
                                    <td className="p-4">
                                        <div className="font-medium text-gray-900">{guest.name}</div>
                                        <div className="text-xs text-gray-500">{guest.phone} {guest.email ? `• ${guest.email}` : ''}</div>
                                    </td>
                                    <td className="p-4 text-gray-600">
                                        {guest.group}
                                    </td>
                                    <td className="p-4 text-gray-600">
                                        {guest.plus_ones}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold
                                            ${guest.rsvp_status === 'confirmed' ? 'bg-green-100 text-green-700' : ''}
                                            ${guest.rsvp_status === 'pending' ? 'bg-yellow-100 text-yellow-700' : ''}
                                            ${guest.rsvp_status === 'declined' ? 'bg-red-100 text-red-700' : ''}
                                        `}>
                                            {guest.rsvp_status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right space-x-2">
                                        <button
                                            onClick={() => openEditModal(guest)}
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteGuest(guest)}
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
            {/* Pagination could go here */}

            {/* Create/Edit Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">{editingGuest ? 'Edit Guest' : 'Add Guest'}</h3>
                        <form onSubmit={submitGuest} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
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
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <input
                                        type="text"
                                        value={data.phone}
                                        onChange={e => setData('phone', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Group</label>
                                    <select
                                        value={data.group}
                                        onChange={e => setData('group', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                    >
                                        <option value="Family">Family</option>
                                        <option value="Friend">Friend</option>
                                        <option value="Colleague">Colleague</option>
                                        <option value="VIP">VIP</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Plus Ones</label>
                                    <input
                                        type="number"
                                        value={data.plus_ones}
                                        onChange={e => setData('plus_ones', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">RSVP Status</label>
                                <select
                                    value={data.rsvp_status}
                                    onChange={e => setData('rsvp_status', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="declined">Declined</option>
                                </select>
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
                                    {editingGuest ? 'Update' : 'Add Guest'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
