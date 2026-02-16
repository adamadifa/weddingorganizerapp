import { Head } from '@inertiajs/react';
import BrideLayout from '@/Layouts/BrideLayout';

export default function Index({ vendors }) {
    const categoryColors = {
        Catering: 'bg-pink-50 text-pink-600',
        Photography: 'bg-indigo-50 text-indigo-600',
        Decoration: 'bg-orange-50 text-orange-600',
        Venue: 'bg-emerald-50 text-emerald-600',
        Entertainment: 'bg-yellow-50 text-yellow-600',
        MUA: 'bg-rose-50 text-rose-600',
    };

    return (
        <BrideLayout>
            <Head title="Vendors" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">My Vendors</h2>
                <p className="text-gray-500 text-sm">View all vendors assigned to your wedding by the organizer.</p>
            </div>

            {vendors.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
                    <svg className="w-16 h-16 mx-auto mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    <p className="text-gray-400">No vendors have been assigned yet.</p>
                    <p className="text-gray-400 text-sm mt-1">Your Wedding Organizer will add vendors for you.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {vendors.map((vendor) => (
                        <div key={vendor.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(vendor.name)}&background=f3f4f6&color=6b7280&bold=true`} alt={vendor.name} className="w-12 h-12 rounded-xl" />
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[vendor.category] || 'bg-gray-100 text-gray-600'}`}>
                                    {vendor.category || 'Uncategorized'}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-gray-800 mb-1">{vendor.name}</h3>
                            {vendor.details && <p className="text-sm text-gray-500 mb-4 line-clamp-2">{vendor.details}</p>}

                            {/* Price */}
                            {vendor.default_price > 0 && (
                                <p className="text-lg font-bold text-purple-600 mb-4">
                                    Rp {parseFloat(vendor.default_price).toLocaleString()}
                                </p>
                            )}

                            {/* Contact Info */}
                            <div className="border-t border-gray-100 pt-4 space-y-2">
                                {vendor.contact_phone && (
                                    <div className="flex items-center text-sm text-gray-500">
                                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                        {vendor.contact_phone}
                                    </div>
                                )}
                                {vendor.contact_email && (
                                    <div className="flex items-center text-sm text-gray-500">
                                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                        {vendor.contact_email}
                                    </div>
                                )}
                                {vendor.website && (
                                    <div className="flex items-center text-sm text-gray-500">
                                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                                        <a href={vendor.website} target="_blank" className="text-purple-600 hover:underline">{vendor.website}</a>
                                    </div>
                                )}
                            </div>

                            {/* Rating */}
                            {vendor.rating_internal > 0 && (
                                <div className="mt-4 flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className={`w-4 h-4 ${star <= vendor.rating_internal ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </BrideLayout>
    );
}
