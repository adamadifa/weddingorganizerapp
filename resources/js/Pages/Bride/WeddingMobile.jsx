import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import BrideMobileLayout from '@/Layouts/BrideMobileLayout';

export default function WeddingMobile({ wedding }) {
    const [isEditing, setIsEditing] = useState(false);
    const { data, setData, put, processing, errors } = useForm({
        partner_1_name: wedding.partner_1_name || '',
        partner_2_name: wedding.partner_2_name || '',
        wedding_date: wedding.wedding_date ? wedding.wedding_date.split('T')[0] : '',
        theme: wedding.theme || '',
        location: wedding.location || '',
        budget_total: wedding.budget_total || 0,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/my-wedding', {
            preserveScroll: true,
            onSuccess: () => setIsEditing(false),
        });
    };

    const statusColor = {
        planning: 'bg-blue-50 text-blue-600',
        booking: 'bg-yellow-50 text-yellow-600',
        final: 'bg-purple-50 text-purple-600',
        completed: 'bg-green-50 text-green-600',
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Date not set';
        return new Date(dateString).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <BrideMobileLayout title="My Wedding">
            <Head title="My Wedding" />

            {/* Cover / Header Card */}
            <div className="bg-purple-600 rounded-3xl p-8 mb-6 mx-2 mt-2 text-white relative overflow-hidden shadow-xl shadow-purple-200 text-center group">
                {/* Abstract Ornaments - Top Right */}
                <svg className="absolute top-0 right-0 w-32 h-32 text-white/10 transform translate-x-10 -translate-y-10" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M50 0C50 27.614 27.614 50 0 50C27.614 50 50 72.386 50 100C50 72.386 72.386 50 100 50C72.386 50 50 27.614 50 0Z" />
                </svg>

                {/* Abstract Ornaments - Bottom Left */}
                <svg className="absolute bottom-0 left-0 w-40 h-40 text-white/5 transform -translate-x-10 translate-y-10 rotate-90" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M50 0C50 27.614 27.614 50 0 50C27.614 50 50 72.386 50 100C50 72.386 72.386 50 100 50C72.386 50 50 27.614 50 0Z" />
                </svg>

                {/* Subtle Texture */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl mix-blend-overlay"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-10 -mb-10 blur-3xl mix-blend-overlay"></div>

                <div className="relative z-10 flex flex-col items-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 bg-white/20 text-white border border-white/20`}>
                        {wedding.status || 'Planning'}
                    </span>

                    <h2 className="text-3xl font-serif font-bold mb-2 leading-tight">
                        {data.partner_1_name} <br /> <span className="text-xl opacity-80 font-sans font-normal">&</span> <br /> {data.partner_2_name}
                    </h2>

                    <div className="mt-6 w-16 h-1 bg-white/30 rounded-full"></div>

                    <p className="mt-6 text-lg font-medium">{formatDate(data.wedding_date)}</p>
                    {data.location && (
                        <p className="text-sm text-purple-100 mt-1 flex items-center justify-center gap-1 opacity-90">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            {data.location}
                        </p>
                    )}
                </div>
            </div>

            {/* Details Grid */}
            <div className="px-4 space-y-4 pb-24">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center text-pink-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                        </div>
                        <h3 className="font-bold text-gray-800">Wedding Theme</h3>
                    </div>
                    <p className="text-gray-600 text-sm ml-11">{data.theme || 'No theme selected yet.'}</p>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <h3 className="font-bold text-gray-800">Est. Budget</h3>
                    </div>
                    <p className="text-gray-600 text-sm ml-11">Rp {parseInt(data.budget_total).toLocaleString('id-ID')}</p>
                </div>

                <button
                    onClick={() => setIsEditing(true)}
                    className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-bold shadow-lg shadow-gray-200 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                    Edit Details
                </button>
            </div>

            {/* Edit Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800">Edit Wedding</h3>
                            <button onClick={() => setIsEditing(false)} className="p-2 bg-gray-100 rounded-full text-gray-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Partner 1</label>
                                    <input type="text" value={data.partner_1_name} onChange={e => setData('partner_1_name', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Partner 2</label>
                                    <input type="text" value={data.partner_2_name} onChange={e => setData('partner_2_name', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Wedding Date</label>
                                <input type="date" value={data.wedding_date} onChange={e => setData('wedding_date', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Theme</label>
                                <input type="text" value={data.theme} onChange={e => setData('theme', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Location</label>
                                <input type="text" value={data.location} onChange={e => setData('location', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Total Budget</label>
                                <input type="number" value={data.budget_total} onChange={e => setData('budget_total', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-gray-900 transition" />
                            </div>

                            <div className="pt-2">
                                <button type="submit" disabled={processing} className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-bold shadow-lg shadow-gray-200">
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </BrideMobileLayout>
    );
}
