import { Head, useForm, router } from '@inertiajs/react';
import BrideLayout from '@/Layouts/BrideLayout';
import { useState } from 'react';

export default function Index({ timelines, weddingDate }) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        title: '',
        description: '',
        start_time: '',
        end_time: '',
        location: '',
        pic: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            put(`/timeline/${editingId}`, { preserveScroll: true, onSuccess: () => { reset(); setEditingId(null); setShowForm(false); } });
        } else {
            post('/timeline', { preserveScroll: true, onSuccess: () => { reset(); setShowForm(false); } });
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setData({
            title: item.title,
            description: item.description || '',
            start_time: item.start_time ? item.start_time.substring(0, 5) : '',
            end_time: item.end_time ? item.end_time.substring(0, 5) : '',
            location: item.location || '',
            pic: item.pic || '',
        });
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (confirm('Remove this rundown item?')) {
            router.delete(`/timeline/${id}`, { preserveScroll: true });
        }
    };

    const formatTime = (time) => {
        if (!time) return '';
        return time.substring(0, 5);
    };

    const eventColors = [
        'border-purple-400 bg-purple-50',
        'border-pink-400 bg-pink-50',
        'border-blue-400 bg-blue-50',
        'border-orange-400 bg-orange-50',
        'border-green-400 bg-green-50',
        'border-indigo-400 bg-indigo-50',
    ];

    const dotColors = [
        'bg-purple-500',
        'bg-pink-500',
        'bg-blue-500',
        'bg-orange-500',
        'bg-green-500',
        'bg-indigo-500',
    ];

    return (
        <BrideLayout>
            <Head title="Wedding Timeline" />

            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Wedding Day Timeline</h2>
                    <p className="text-gray-500 text-sm">
                        Plan the rundown for your big day
                        {weddingDate && ` — ${new Date(weddingDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`}
                    </p>
                </div>
                <button
                    onClick={() => { setShowForm(!showForm); setEditingId(null); reset(); }}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition shadow-lg shadow-purple-200 flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                    Add Event
                </button>
            </div>

            {/* Add/Edit Form */}
            {showForm && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">{editingId ? 'Edit Event' : 'Add New Event'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-600 mb-1">Event Title *</label>
                                <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" placeholder="e.g., Akad Nikah" />
                                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Start Time *</label>
                                <input type="time" value={data.start_time} onChange={e => setData('start_time', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" />
                                {errors.start_time && <p className="text-red-500 text-xs mt-1">{errors.start_time}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">End Time</label>
                                <input type="time" value={data.end_time} onChange={e => setData('end_time', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Location</label>
                                <input type="text" value={data.location} onChange={e => setData('location', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" placeholder="e.g., Grand Ballroom" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Person in Charge</label>
                                <input type="text" value={data.pic} onChange={e => setData('pic', e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition" placeholder="e.g., WO Team" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
                                <textarea value={data.description} onChange={e => setData('description', e.target.value)} rows="2" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition resize-none" placeholder="Optional notes..."></textarea>
                            </div>
                        </div>
                        <div className="mt-4 flex gap-3 justify-end">
                            <button type="button" onClick={() => { setShowForm(false); setEditingId(null); reset(); }} className="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition">Cancel</button>
                            <button type="submit" disabled={processing} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition disabled:opacity-50">{editingId ? 'Update' : 'Add Event'}</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Timeline View */}
            {timelines.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
                    <svg className="w-16 h-16 mx-auto mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p className="text-gray-400">No timeline events yet.</p>
                    <p className="text-gray-400 text-sm mt-1">Start planning your wedding day rundown!</p>
                </div>
            ) : (
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                    <div className="space-y-6">
                        {timelines.map((item, index) => (
                            <div key={item.id} className="relative flex items-start group">
                                {/* Dot */}
                                <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl ${eventColors[index % eventColors.length]} border-2 flex flex-col items-center justify-center`}>
                                    <span className="text-xs font-bold text-gray-700">{formatTime(item.start_time)}</span>
                                </div>

                                {/* Content Card */}
                                <div className="ml-6 flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h4 className="text-lg font-bold text-gray-800">{item.title}</h4>
                                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                                    {formatTime(item.start_time)}{item.end_time ? ` - ${formatTime(item.end_time)}` : ''}
                                                </span>
                                                {item.location && (
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                        {item.location}
                                                    </span>
                                                )}
                                                {item.pic && (
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                                        {item.pic}
                                                    </span>
                                                )}
                                            </div>
                                            {item.description && <p className="text-sm text-gray-500 mt-2">{item.description}</p>}
                                        </div>
                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                                            <button onClick={() => handleEdit(item)} className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                            </button>
                                            <button onClick={() => handleDelete(item.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </BrideLayout>
    );
}
