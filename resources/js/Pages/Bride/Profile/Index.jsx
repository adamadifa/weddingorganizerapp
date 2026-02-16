import { Head, useForm } from '@inertiajs/react';
import BrideLayout from '@/Layouts/BrideLayout';
import { useState } from 'react';

export default function Index({ user }) {
    const [showSuccess, setShowSuccess] = useState(false);
    const [showPasswordSuccess, setShowPasswordSuccess] = useState(false);

    const profileForm = useForm({
        name: user.name || '',
        email: user.email || '',
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleProfile = (e) => {
        e.preventDefault();
        profileForm.put('/profile', {
            preserveScroll: true,
            onSuccess: () => {
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 3000);
            },
        });
    };

    const handlePassword = (e) => {
        e.preventDefault();
        passwordForm.put('/profile/password', {
            preserveScroll: true,
            onSuccess: () => {
                passwordForm.reset();
                setShowPasswordSuccess(true);
                setTimeout(() => setShowPasswordSuccess(false), 3000);
            },
        });
    };

    return (
        <BrideLayout>
            <Head title="Profile Settings" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Profile Settings</h2>
                <p className="text-gray-500 text-sm">Manage your account information and security.</p>
            </div>

            <div className="max-w-2xl space-y-8">
                {/* Profile Info */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-5 mb-8">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-purple-200">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
                            <p className="text-gray-500 text-sm">{user.email}</p>
                            <span className="inline-block mt-1 text-xs font-medium px-3 py-1 bg-purple-50 text-purple-600 rounded-full">Bride</span>
                        </div>
                    </div>

                    {showSuccess && (
                        <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-xl text-green-700 text-sm flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            Profile updated successfully!
                        </div>
                    )}

                    <form onSubmit={handleProfile}>
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={profileForm.data.name}
                                    onChange={e => profileForm.setData('name', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                                />
                                {profileForm.errors.name && <p className="text-red-500 text-xs mt-1">{profileForm.errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={profileForm.data.email}
                                    onChange={e => profileForm.setData('email', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                                />
                                {profileForm.errors.email && <p className="text-red-500 text-xs mt-1">{profileForm.errors.email}</p>}
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button type="submit" disabled={profileForm.processing} className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition shadow-lg shadow-purple-200 disabled:opacity-50">
                                {profileForm.processing ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Change Password */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Change Password</h3>
                    <p className="text-gray-500 text-sm mb-6">Update your password to keep your account secure.</p>

                    {showPasswordSuccess && (
                        <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-xl text-green-700 text-sm flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            Password changed successfully!
                        </div>
                    )}

                    <form onSubmit={handlePassword}>
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">Current Password</label>
                                <input
                                    type="password"
                                    value={passwordForm.data.current_password}
                                    onChange={e => passwordForm.setData('current_password', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                                />
                                {passwordForm.errors.current_password && <p className="text-red-500 text-xs mt-1">{passwordForm.errors.current_password}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">New Password</label>
                                <input
                                    type="password"
                                    value={passwordForm.data.password}
                                    onChange={e => passwordForm.setData('password', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                                />
                                {passwordForm.errors.password && <p className="text-red-500 text-xs mt-1">{passwordForm.errors.password}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">Confirm New Password</label>
                                <input
                                    type="password"
                                    value={passwordForm.data.password_confirmation}
                                    onChange={e => passwordForm.setData('password_confirmation', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition"
                                />
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button type="submit" disabled={passwordForm.processing} className="px-8 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-xl font-semibold transition shadow-lg shadow-gray-200 disabled:opacity-50">
                                {passwordForm.processing ? 'Updating...' : 'Update Password'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </BrideLayout>
    );
}
