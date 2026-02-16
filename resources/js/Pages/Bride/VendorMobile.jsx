import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import BrideMobileLayout from '@/Layouts/BrideMobileLayout';

export default function VendorMobile({ vendors }) {
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');

    const categories = ['All', ...new Set(vendors.map(v => v.category).filter(Boolean))];

    const categoryColors = {
        Catering: 'bg-pink-50 text-pink-600 border-pink-100',
        Photography: 'bg-indigo-50 text-indigo-600 border-indigo-100',
        Decoration: 'bg-orange-50 text-orange-600 border-orange-100',
        Venue: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        Entertainment: 'bg-yellow-50 text-yellow-600 border-yellow-100',
        MUA: 'bg-rose-50 text-rose-600 border-rose-100',
        Default: 'bg-gray-50 text-gray-600 border-gray-100'
    };

    const filteredVendors = vendors.filter(v => {
        const matchesFilter = filter === 'All' || v.category === filter;
        const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) ||
            (v.category && v.category.toLowerCase().includes(search.toLowerCase()));
        return matchesFilter && matchesSearch;
    });

    const formatCurrency = (val) => {
        return 'Rp ' + parseFloat(val || 0).toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    };

    return (
        <BrideMobileLayout title="My Vendors">
            <Head title="Vendors" />

            {/* Sticky Search & Filter */}
            <div className="sticky top-[58px] bg-gray-50/95 backdrop-blur-sm z-20 pb-4 space-y-3">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search vendors..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border-0 shadow-sm rounded-xl text-sm focus:ring-2 focus:ring-purple-200 outline-none"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${filter === cat ? 'bg-purple-600 text-white border-purple-600 shadow-md' : 'bg-white text-gray-600 border-gray-200 shadow-sm'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Vendor List */}
            <div className="space-y-4 pb-24">
                {filteredVendors.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        </div>
                        <p className="text-gray-500 text-sm">No vendors found</p>
                    </div>
                ) : (
                    filteredVendors.map(vendor => {
                        const badgeStyle = categoryColors[vendor.category] || categoryColors.Default;

                        return (
                            <div key={vendor.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group active:scale-[0.99] transition-transform">
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(vendor.name)}&background=random&color=fff&bold=true`}
                                                alt={vendor.name}
                                                className="w-12 h-12 rounded-xl object-cover shadow-sm"
                                            />
                                            <div>
                                                <h3 className="font-bold text-gray-800 text-sm leading-tight">{vendor.name}</h3>
                                                <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${badgeStyle}`}>
                                                    {vendor.category || 'Vendor'}
                                                </span>
                                            </div>
                                        </div>
                                        {vendor.rating_internal > 0 && (
                                            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">
                                                <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                                <span className="text-xs font-bold text-yellow-700">{vendor.rating_internal}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Price & Details */}
                                    <div className="mb-4">
                                        {vendor.default_price > 0 && (
                                            <p className="text-purple-600 font-bold text-base mb-1">
                                                {formatCurrency(vendor.default_price)}
                                            </p>
                                        )}
                                        {vendor.details && (
                                            <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{vendor.details}</p>
                                        )}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2 pt-3 border-t border-gray-50">
                                        {vendor.contact_phone && (
                                            <a href={`https://wa.me/${vendor.contact_phone.replace(/[^0-9]/g, '')}`} target="_blank" className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-50 text-green-700 rounded-lg text-xs font-bold active:bg-green-100 transition">
                                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                                                Chat
                                            </a>
                                        )}
                                        {vendor.website && (
                                            <a href={vendor.website} target="_blank" className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-gray-50 text-gray-700 rounded-lg text-xs font-bold active:bg-gray-100 transition">
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                                Website
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

        </BrideMobileLayout>
    );
}
