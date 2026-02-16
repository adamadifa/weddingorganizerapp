import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function WoRegister() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        business_name: '',
        phone: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post('/wo/register');
    };

    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gray-100 font-sans text-gray-900 antialiased">
            <Head title="WO Registration" />

            <div className="flex flex-col items-center">
                <Link href="/" className="mb-4 flex items-center gap-2">
                    <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center text-white">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" clipRule="evenodd" /></svg>
                    </div>
                    <span className="text-2xl font-bold text-gray-900">WeddingOS</span>
                </Link>
                <h2 className="text-xl font-semibold text-gray-700">Register as Wedding Organizer</h2>
            </div>

            <div className="w-full sm:max-w-md mt-6 px-6 py-4 bg-white shadow-md overflow-hidden sm:rounded-lg">
                <form onSubmit={submit}>
                    {/* Business Name */}
                    <div>
                        <label htmlFor="business_name" className="block font-medium text-sm text-gray-700">
                            Business Name
                        </label>
                        <input
                            id="business_name"
                            type="text"
                            value={data.business_name}
                            onChange={e => setData('business_name', e.target.value)}
                            className="mt-1 block w-full border-gray-300 focus:border-rose-500 focus:ring-rose-500 rounded-md shadow-sm"
                            required
                            autoFocus
                        />
                        <span className="text-red-600 text-sm mt-2 block">{errors.business_name}</span>
                    </div>

                    {/* Name */}
                    <div className="mt-4">
                        <label htmlFor="name" className="block font-medium text-sm text-gray-700">
                            Full Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="mt-1 block w-full border-gray-300 focus:border-rose-500 focus:ring-rose-500 rounded-md shadow-sm"
                            required
                        />
                        <span className="text-red-600 text-sm mt-2 block">{errors.name}</span>
                    </div>

                    {/* Email */}
                    <div className="mt-4">
                        <label htmlFor="email" className="block font-medium text-sm text-gray-700">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="mt-1 block w-full border-gray-300 focus:border-rose-500 focus:ring-rose-500 rounded-md shadow-sm"
                            required
                        />
                        <span className="text-red-600 text-sm mt-2 block">{errors.email}</span>
                    </div>

                    {/* Password */}
                    <div className="mt-4">
                        <label htmlFor="password" className="block font-medium text-sm text-gray-700">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="mt-1 block w-full border-gray-300 focus:border-rose-500 focus:ring-rose-500 rounded-md shadow-sm"
                            required
                        />
                        <span className="text-red-600 text-sm mt-2 block">{errors.password}</span>
                    </div>

                    {/* Confirm Password */}
                    <div className="mt-4">
                        <label htmlFor="password_confirmation" className="block font-medium text-sm text-gray-700">
                            Confirm Password
                        </label>
                        <input
                            id="password_confirmation"
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            className="mt-1 block w-full border-gray-300 focus:border-rose-500 focus:ring-rose-500 rounded-md shadow-sm"
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        <Link
                            href="/login"
                            className="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500"
                        >
                            Already registered?
                        </Link>

                        <button
                            className="ml-4 inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700 focus:bg-gray-700 active:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition ease-in-out duration-150"
                            disabled={processing}
                        >
                            Register as WO
                        </button>
                    </div>

                    <div className="mt-6 text-center border-t pt-4">
                        <p className="text-sm text-gray-500">
                            Are you a Bride?{' '}
                            <Link href="/register" className="text-rose-600 font-semibold hover:underline">Register here</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
