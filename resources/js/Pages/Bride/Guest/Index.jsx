import { Head, useForm, router } from '@inertiajs/react';
import BrideLayout from '@/Layouts/BrideLayout';
import { useState } from 'react';

export default function Index({ guests }) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [filter, setFilter] = useState('all');

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        phone: '',
        email: '',
        group: 'family',
        rsvp_status: 'pending',
        plus_ones: 0,
        notes: '',
    });

    const filteredGuests = filter === 'all' ? guests : guests.filter(g => g.rsvp_status === filter);

    const confirmed = guests.filter(g => g.rsvp_status === 'confirmed').length;
    const pending = guests.filter(g => g.rsvp_status === 'pending').length;
    const declined = guests.filter(g => g.rsvp_status === 'declined').length;
    const totalWithPlusOnes = guests.reduce((acc, g) => acc + 1 + (g.plus_ones || 0), 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            put(`/guests/${editingId}`, { preserveScroll: true, onSuccess: () => { reset(); setEditingId(null); setShowForm(false); } });
        } else {
            post('/guests', { preserveScroll: true, onSuccess: () => { reset(); setShowForm(false); } });
        }
    };

    const handleEdit = (guest) => {
        setEditingId(guest.id);
        setData({
            name: guest.name,
            phone: guest.phone || '',
            email: guest.email || '',
            group: guest.group,
            rsvp_status: guest.rsvp_status,
            plus_ones: guest.plus_ones || 0,
            notes: guest.notes || '',
        });
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to remove this guest?')) {
            router.delete(`/guests/${id}`, { preserveScroll: true });
        }
    };

    const rsvpBadge = {
        confirmed: 'bg-green-50 text-green-600',
        pending: 'bg-yellow-50 text-yellow-600',
        declined: 'bg-red-50 text-red-600',
    };

    const groupBadge = {
        family: 'bg-purple-50 text-purple-600',
        friend: 'bg-blue-50 text-blue-600',
        colleague: 'bg-orange-50 text-orange-600',
        other: 'bg-gray-100 text-gray-600',
    };

    return (
        <BrideLayout>
            <Head title="Guest List" />

            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Guest List</h2>
                    <p className="text-gray-500 text-sm">Manage all your wedding guests and track RSVPs.</p>
                </div>
                <div className="flex gap-3">
                    <a
                        href="/guests/export-excel"
                        target="_blank"
                        className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition shadow-lg shadow-green-200 flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        Excel
                    </a>
                    <a
                        href="/guests/export-pdf"
                        target="_blank"
                        className="px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition shadow-lg shadow-red-200 flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                        PDF
                    </a>
                    <button
                        onClick={() => { setShowForm(!showForm); setEditingId(null); reset(); }}
                        className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition shadow-lg shadow-purple-200 flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                        Add Guest
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <p className="text-3xl font-bold text-gray-800">{guests.length}</p>
                    <p className="text-sm text-gray-500">Total Guests</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <p className="text-3xl font-bold text-green-600">{confirmed}</p>
                    <p className="text-sm text-gray-500">Confirmed</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <p className="text-3xl font-bold text-yellow-600">{pending}</p>
                    <p className="text-sm text-gray-500">Pending</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <p className="text-3xl font-bold text-purple-600">{totalWithPlusOnes}</p>
                    <p className="text-sm text-gray-500">Total w/ Plus Ones</p>
                </div>
            </div>

            {/* Add/Edit Form */}
            {showForm && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">{editingId ? 'Edit Guest' : 'Add New Guest'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Name *</label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" placeholder="Guest name" />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Phone</label>
                                <input type="text" value={data.phone} onChange={e => setData('phone', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" placeholder="08xx" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                                <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" placeholder="guest@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Group</label>
                                <select value={data.group} onChange={e => setData('group', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition">
                                    <option value="family">Family</option>
                                    <option value="friend">Friend</option>
                                    <option value="colleague">Colleague</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">RSVP Status</label>
                                <select value={data.rsvp_status} onChange={e => setData('rsvp_status', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition">
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="declined">Declined</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Plus Ones</label>
                                <input type="number" min="0" value={data.plus_ones} onChange={e => setData('plus_ones', parseInt(e.target.value) || 0)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" />
                            </div>
                        </div>
                        <div className="mt-4 flex gap-3 justify-end">
                            <button type="button" onClick={() => { setShowForm(false); setEditingId(null); reset(); }} className="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition">Cancel</button>
                            <button type="submit" disabled={processing} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition disabled:opacity-50">{editingId ? 'Update' : 'Add Guest'}</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Filter Tabs */}
            <div className="flex gap-2 mb-6">
                {['all', 'confirmed', 'pending', 'declined'].map(f => (
                    <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 text-sm font-medium rounded-lg transition ${filter === f ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            {/* Guest Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {filteredGuests.length === 0 ? (
                    <div className="text-center py-16 text-gray-400">
                        <svg className="w-16 h-16 mx-auto mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <p>No guests found. Start adding your guests!</p>
                    </div>
                ) : (
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Group</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">RSVP</th>
                                <th className="text-center px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">+</th>
                                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredGuests.map((guest) => (
                                <tr key={guest.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-gray-800">{guest.name}</p>
                                        {guest.notes && <p className="text-xs text-gray-400 mt-0.5">{guest.notes}</p>}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {guest.phone && <p>{guest.phone}</p>}
                                        {guest.email && <p className="text-xs">{guest.email}</p>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${groupBadge[guest.group]}`}>
                                            {guest.group.charAt(0).toUpperCase() + guest.group.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${rsvpBadge[guest.rsvp_status]}`}>
                                            {guest.rsvp_status.charAt(0).toUpperCase() + guest.rsvp_status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-sm text-gray-600">{guest.plus_ones}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => handleEdit(guest)} className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                            </button>
                                            <button onClick={() => handleDelete(guest.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </BrideLayout>
    );
}
