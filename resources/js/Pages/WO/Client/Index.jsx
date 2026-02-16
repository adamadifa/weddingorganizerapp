import React, { useState } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Index({ clients, filters }) {
    const { success } = usePage().props;
    const [searchQuery, setSearchQuery] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('wo.clients.index'), { search: searchQuery }, { preserveState: true });
    };

    const deleteClient = (client) => {
        if (confirm(`Are you sure you want to delete ${client.name}? This will also delete their wedding data.`)) {
            router.delete(route('wo.clients.destroy', client.id));
        }
    };

    // Updated Menu Items with Clients pointing to correct route
    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="Manage Clients" />

            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Clients</h2>
                    <p className="text-gray-500 text-sm">Manage couples and their accounts.</p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Link
                        href={route('wo.weddings.create')}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow-sm hover:bg-purple-700 transition font-medium text-sm flex-shrink-0"
                    >
                        Add Client (New Wedding)
                    </Link>
                </div>
            </div>

            {/* Search */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                    <button type="submit" className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                        Search
                    </button>
                </form>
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
                            <th className="p-4 font-semibold">Name</th>
                            <th className="p-4 font-semibold">Email</th>
                            <th className="p-4 font-semibold">Weddings</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-100">
                        {clients.data.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="p-8 text-center text-gray-500">
                                    No clients found.
                                </td>
                            </tr>
                        ) : (
                            clients.data.map((client) => (
                                <tr key={client.id} className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-medium text-gray-900">
                                        {client.name}
                                    </td>
                                    <td className="p-4 text-gray-600">
                                        {client.email}
                                    </td>
                                    <td className="p-4 text-gray-600">
                                        {client.weddings.map(w => (
                                            <div key={w.id} className="text-xs bg-purple-100 text-purple-700 rounded px-2 py-1 inline-block mr-1 mb-1">
                                                {w.partner_1_name} & {w.partner_2_name}
                                            </div>
                                        ))}
                                    </td>
                                    <td className="p-4 text-right space-x-2">
                                        <Link
                                            href={route('wo.clients.edit', client.id)}
                                            className="text-purple-600 hover:text-purple-800 font-medium"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => deleteClient(client)}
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
        </AppLayout>
    );
}
