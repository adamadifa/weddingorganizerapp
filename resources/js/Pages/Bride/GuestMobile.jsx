import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import BrideMobileLayout from '@/Layouts/BrideMobileLayout';

export default function GuestMobile({ guests }) {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        phone: '',
        email: '',
        group: 'family',
        rsvp_status: 'pending',
        plus_ones: 0,
        notes: '',
    });

    // Filtering logic
    const filteredGuests = guests.filter(g => {
        const matchesFilter = filter === 'all' || g.rsvp_status === filter;
        const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase()) ||
            (g.group && g.group.toLowerCase().includes(search.toLowerCase()));
        return matchesFilter && matchesSearch;
    });

    // Stats
    const confirmed = guests.filter(g => g.rsvp_status === 'confirmed').length;
    const pending = guests.filter(g => g.rsvp_status === 'pending').length;
    const totalGuests = guests.length;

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
        if (confirm('Remove this guest?')) {
            router.delete(`/guests/${id}`, { preserveScroll: true });
        }
    };

    const rsvpConfig = {
        confirmed: { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', icon: 'check-circle' },
        pending: { color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100', icon: 'clock' },
        declined: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', icon: 'x-circle' },
    };

    return (
        <BrideMobileLayout title="Guest List">
            <Head title="Guests" />

            {/* Quick Stats Banner */}
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 min-w-[100px] flex-1">
                    <p className="text-xs text-gray-500 mb-1">Total</p>
                    <p className="text-xl font-bold text-gray-800">{totalGuests}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-2xl border border-green-100 min-w-[100px] flex-1">
                    <p className="text-xs text-green-600 mb-1">Confirmed</p>
                    <p className="text-xl font-bold text-green-700">{confirmed}</p>
                </div>
                <div className="bg-yellow-50 p-3 rounded-2xl border border-yellow-100 min-w-[100px] flex-1">
                    <p className="text-xs text-yellow-600 mb-1">Pending</p>
                    <p className="text-xl font-bold text-yellow-700">{pending}</p>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="sticky top-[58px] bg-gray-50/95 backdrop-blur-sm z-20 pb-4 space-y-3">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search guests..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border-0 shadow-sm rounded-xl text-sm focus:ring-2 focus:ring-purple-200 outline-none"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                    {['all', 'confirmed', 'pending', 'declined'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${filter === f ? 'bg-gray-800 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 shadow-sm'
                                }`}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Guest List */}
            <div className="space-y-3 pb-24">
                {filteredGuests.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                        </div>
                        <p className="text-gray-500 text-sm">No guests found</p>
                    </div>
                ) : (
                    filteredGuests.map(guest => {
                        const status = rsvpConfig[guest.rsvp_status];
                        return (
                            <div key={guest.id} onClick={() => handleEdit(guest)} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 active:scale-[0.99] transition-transform">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-gray-800">{guest.name}</h3>
                                        <p className="text-xs text-gray-400 capitalize">{guest.group}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide border ${status.bg} ${status.color} ${status.border}`}>
                                        {guest.rsvp_status}
                                    </span>
                                </div>

                                <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                                    {guest.plus_ones > 0 && (
                                        <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                            +{guest.plus_ones}
                                        </span>
                                    )}
                                    {guest.phone && (
                                        <span className="flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                            Call
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Floating Action Button */}
            <button
                onClick={() => { setShowForm(true); setEditingId(null); reset(); }}
                className="fixed bottom-24 right-4 w-14 h-14 bg-gray-900 text-white rounded-full shadow-lg shadow-gray-400/50 flex items-center justify-center z-40 active:scale-90 transition-transform"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            </button>

            {/* Form Sheet / Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800">{editingId ? 'Edit Guest' : 'Add Guest'}</h3>
                            <button onClick={() => setShowForm(false)} className="p-2 bg-gray-100 rounded-full text-gray-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                                <input type="text" required value={data.name} onChange={e => setData('name', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" placeholder="e.g. John Doe" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Group</label>
                                    <select value={data.group} onChange={e => setData('group', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition appearance-none">
                                        <option value="family">Family</option>
                                        <option value="friend">Friend</option>
                                        <option value="colleague">Colleague</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">RSVP</label>
                                    <select value={data.rsvp_status} onChange={e => setData('rsvp_status', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition appearance-none">
                                        <option value="pending">Pending</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="declined">Declined</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Plus Ones</label>
                                    <input type="number" min="0" value={data.plus_ones} onChange={e => setData('plus_ones', parseInt(e.target.value) || 0)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone (Opt)</label>
                                    <input type="tel" value={data.phone} onChange={e => setData('phone', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" placeholder="08..." />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Notes (Optional)</label>
                                <textarea value={data.notes} onChange={e => setData('notes', e.target.value)} rows="2" className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition resize-none"></textarea>
                            </div>

                            <div className="flex gap-3 pt-2">
                                {editingId && (
                                    <button type="button" onClick={() => { handleDelete(editingId); setShowForm(false); }} className="flex-1 py-3.5 bg-red-50 text-red-600 rounded-xl font-bold">
                                        Delete
                                    </button>
                                )}
                                <button type="submit" disabled={processing} className="flex-[2] py-3.5 bg-gray-900 text-white rounded-xl font-bold shadow-lg shadow-gray-200">
                                    {editingId ? 'Save Changes' : 'Add Guest'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </BrideMobileLayout>
    );
}
