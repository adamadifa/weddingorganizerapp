import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Show({ user, tenant }) {
    const { success } = usePage().props;

    // --- User Profile Form ---
    const { data: userData, setData: setUserData, put: putUser, processing: userProcessing, errors: userErrors } = useForm({
        name: user.name,
        email: user.email,
    });

    const submitUser = (e) => {
        e.preventDefault();
        putUser(route('wo.profile.update'));
    };

    // --- Password Form ---
    const { data: passwordData, setData: setPasswordData, put: putPassword, processing: passwordProcessing, errors: passwordErrors, reset: resetPassword } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitPassword = (e) => {
        e.preventDefault();
        putPassword(route('wo.profile.password'), {
            onSuccess: () => resetPassword(),
        });
    };

    // --- Tenant Settings Form ---
    const { data: tenantData, setData: setTenantData, post: postTenant, processing: tenantProcessing, errors: tenantErrors } = useForm({
        business_name: tenant.business_name || '',
        domain: tenant.domain || '',
        theme_color: tenant.theme_color || '#000000',
        logo: null,
        _method: 'POST', // Using POST for file upload just in case, though handled by route
    });

    const submitTenant = (e) => {
        e.preventDefault();
        postTenant(route('wo.profile.tenant'));
    };

    const menuItems = WOMenu;

    const [activeTab, setActiveTab] = useState('profile');

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="Profile & Settings" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                <p className="text-gray-500 text-sm">Manage your account and company profile.</p>
            </div>

            {success && (
                <div className="mb-6 bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                    {success}
                </div>
            )}

            <div className="flex flex-col md:flex-row gap-6">
                {/* Sidebar / Tabs */}
                <div className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <nav className="flex flex-col">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`px-4 py-3 text-left text-sm font-medium border-l-4 transition ${activeTab === 'profile' ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-transparent text-gray-600 hover:bg-gray-50'}`}
                            >
                                User Profile
                            </button>
                            <button
                                onClick={() => setActiveTab('password')}
                                className={`px-4 py-3 text-left text-sm font-medium border-l-4 transition ${activeTab === 'password' ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-transparent text-gray-600 hover:bg-gray-50'}`}
                            >
                                Password
                            </button>
                            <button
                                onClick={() => setActiveTab('company')}
                                className={`px-4 py-3 text-left text-sm font-medium border-l-4 transition ${activeTab === 'company' ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-transparent text-gray-600 hover:bg-gray-50'}`}
                            >
                                Company Settings
                            </button>
                        </nav>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1">

                    {/* User Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Profile Information</h2>
                            <form onSubmit={submitUser} className="space-y-4 max-w-lg">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        value={userData.name}
                                        onChange={e => setUserData('name', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {userErrors.name && <p className="text-red-500 text-sm mt-1">{userErrors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={userData.email}
                                        onChange={e => setUserData('email', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {userErrors.email && <p className="text-red-500 text-sm mt-1">{userErrors.email}</p>}
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={userProcessing}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50"
                                    >
                                        Save Profile
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Password Tab */}
                    {activeTab === 'password' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Update Password</h2>
                            <form onSubmit={submitPassword} className="space-y-4 max-w-lg">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                                    <input
                                        type="password"
                                        value={passwordData.current_password}
                                        onChange={e => setPasswordData('current_password', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {passwordErrors.current_password && <p className="text-red-500 text-sm mt-1">{passwordErrors.current_password}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                                    <input
                                        type="password"
                                        value={passwordData.password}
                                        onChange={e => setPasswordData('password', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {passwordErrors.password && <p className="text-red-500 text-sm mt-1">{passwordErrors.password}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                                    <input
                                        type="password"
                                        value={passwordData.password_confirmation}
                                        onChange={e => setPasswordData('password_confirmation', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={passwordProcessing}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50"
                                    >
                                        Update Password
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Company Settings Tab */}
                    {activeTab === 'company' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Company Information</h2>
                            <form onSubmit={submitTenant} className="space-y-4 max-w-lg">
                                {/* Logo Display if exists */}
                                {tenant.logo && (
                                    <div className="mb-4">
                                        <p className="text-sm text-gray-600 mb-2">Current Logo:</p>
                                        <img src={`/storage/${tenant.logo}`} alt="Business Logo" className="h-20 w-auto object-contain border rounded p-1" />
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                                    <input
                                        type="text"
                                        value={tenantData.business_name}
                                        onChange={e => setTenantData('business_name', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {tenantErrors.business_name && <p className="text-red-500 text-sm mt-1">{tenantErrors.business_name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Domain / Slug</label>
                                    <input
                                        type="text"
                                        value={tenantData.domain}
                                        onChange={e => setTenantData('domain', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Used for your public page URL.</p>
                                    {tenantErrors.domain && <p className="text-red-500 text-sm mt-1">{tenantErrors.domain}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Theme Color</label>
                                    <div className="flex items-center space-x-2">
                                        <input
                                            type="color"
                                            value={tenantData.theme_color}
                                            onChange={e => setTenantData('theme_color', e.target.value)}
                                            className="h-10 w-20 border border-gray-300 rounded cursor-pointer"
                                        />
                                        <input
                                            type="text"
                                            value={tenantData.theme_color}
                                            onChange={e => setTenantData('theme_color', e.target.value)}
                                            className="uppercase w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                    {tenantErrors.theme_color && <p className="text-red-500 text-sm mt-1">{tenantErrors.theme_color}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Logo</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setTenantData('logo', e.target.files[0])}
                                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition"
                                    />
                                    {tenantErrors.logo && <p className="text-red-500 text-sm mt-1">{tenantErrors.logo}</p>}
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={tenantProcessing}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50"
                                    >
                                        Save Organization Settings
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
