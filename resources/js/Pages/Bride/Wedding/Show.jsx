import { Head, useForm } from '@inertiajs/react';
import BrideLayout from '@/Layouts/BrideLayout';

export default function Show({ wedding }) {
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
        put(`/my-wedding`, { preserveScroll: true });
    };

    const statusColor = {
        planning: 'bg-blue-50 text-blue-600',
        booking: 'bg-yellow-50 text-yellow-600',
        final: 'bg-purple-50 text-purple-600',
        completed: 'bg-green-50 text-green-600',
    };

    return (
        <BrideLayout>
            <Head title="My Wedding" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">My Wedding</h2>
                <p className="text-gray-500 text-sm">Manage your wedding details and keep everything up to date.</p>
            </div>

            {/* Wedding Status Banner */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 mb-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-10 -mb-10"></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColor[wedding.status] || 'bg-gray-100 text-gray-600'}`}>
                            {wedding.status ? wedding.status.charAt(0).toUpperCase() + wedding.status.slice(1) : 'Planning'}
                        </span>
                    </div>
                    <h3 className="text-3xl font-bold mb-2">{data.partner_1_name} & {data.partner_2_name}</h3>
                    <p className="text-white/80 text-lg">
                        {data.wedding_date ? new Date(data.wedding_date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Date not set'}
                    </p>
                    {data.location && <p className="text-white/60 mt-1 flex items-center gap-1">📍 {data.location}</p>}
                </div>
            </div>

            {/* Edit Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h3 className="text-lg font-bold text-gray-800 mb-6">Wedding Details</h3>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Partner 1 Name</label>
                            <input
                                type="text"
                                value={data.partner_1_name}
                                onChange={(e) => setData('partner_1_name', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                            />
                            {errors.partner_1_name && <p className="text-red-500 text-xs mt-1">{errors.partner_1_name}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Partner 2 Name</label>
                            <input
                                type="text"
                                value={data.partner_2_name}
                                onChange={(e) => setData('partner_2_name', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                            />
                            {errors.partner_2_name && <p className="text-red-500 text-xs mt-1">{errors.partner_2_name}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Wedding Date</label>
                            <input
                                type="date"
                                value={data.wedding_date}
                                onChange={(e) => setData('wedding_date', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                            />
                            {errors.wedding_date && <p className="text-red-500 text-xs mt-1">{errors.wedding_date}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Theme</label>
                            <input
                                type="text"
                                value={data.theme}
                                onChange={(e) => setData('theme', e.target.value)}
                                placeholder="e.g., Rustic, Garden, Modern..."
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Location</label>
                            <input
                                type="text"
                                value={data.location}
                                onChange={(e) => setData('location', e.target.value)}
                                placeholder="e.g., Grand Hyatt Ballroom"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Total Budget</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">Rp</span>
                                <input
                                    type="number"
                                    value={data.budget_total}
                                    onChange={(e) => setData('budget_total', e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition shadow-lg shadow-purple-200 disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </BrideLayout>
    );
}
