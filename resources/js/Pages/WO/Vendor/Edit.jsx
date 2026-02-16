import React, { useState, useCallback } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';
import Swal from 'sweetalert2';

export default function Edit({ vendor, categories }) {
    const { success } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        name: vendor.name || '',
        category: vendor.category || '',
        default_price: vendor.default_price || '',
        contact_phone: vendor.contact_phone || '',
        contact_email: vendor.contact_email || '',
        website: vendor.website || '',
        details: vendor.details || '',
    });

    const [touched, setTouched] = useState({});
    const [clientErrors, setClientErrors] = useState({});

    const validateField = useCallback((name, value) => {
        let error = '';
        switch (name) {
            case 'name':
                if (!value || !value.trim()) error = 'Vendor name is required.';
                else if (value.trim().length < 3) error = 'Minimum 3 characters.';
                break;
            case 'category':
                if (!value) error = 'Please select a category.';
                break;
            case 'contact_email':
                if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Invalid email address.';
                break;
            case 'default_price':
                if (value && Number(value) < 0) error = 'Price cannot be negative.';
                break;
            default:
                break;
        }
        return error;
    }, []);

    const handleBlur = (name) => {
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name, data[name]);
        setClientErrors(prev => ({ ...prev, [name]: error }));
    };

    const handleChange = (name, value) => {
        setData(name, value);
        if (touched[name]) {
            const error = validateField(name, value);
            setClientErrors(prev => ({ ...prev, [name]: error }));
        }
    };

    const getError = (name) => clientErrors[name] || errors[name] || '';
    const hasError = (name) => touched[name] && !!getError(name);

    const inputClass = (name) =>
        `block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 transition-colors duration-200 peer ${hasError(name)
            ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
            : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
        }`;

    const labelClass = (name) =>
        `absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 ${hasError(name)
            ? 'text-red-500 peer-focus:text-red-500'
            : 'text-gray-500 peer-focus:text-blue-600'
        }`;

    const errorIcon = (
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
    );

    const submit = (e) => {
        e.preventDefault();
        const allFields = ['name', 'category', 'default_price', 'contact_email'];
        const newTouched = {};
        const newErrors = {};
        let hasAny = false;
        allFields.forEach(f => {
            newTouched[f] = true;
            const err = validateField(f, data[f]);
            newErrors[f] = err;
            if (err) hasAny = true;
        });
        setTouched(newTouched);
        setClientErrors(newErrors);

        if (hasAny) return;

        put(route('wo.vendors.update', vendor.id));
    };

    const handleDelete = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('wo.vendors.destroy', vendor.id));
            }
        });
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="Edit Vendor" />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Edit Vendor</h1>
                    <p className="text-gray-500 text-sm">{vendor.name}</p>
                </div>
                <Link
                    href={route('wo.vendors.index')}
                    className="text-gray-600 hover:text-gray-900 font-medium"
                >
                    Back to List
                </Link>
            </div>

            {success && (
                <div className="mb-4 bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    {success}
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-4xl">
                <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6" noValidate>
                    {/* Name */}
                    <div className="col-span-full md:col-span-2 relative">
                        <input
                            type="text"
                            id="name"
                            value={data.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            onBlur={() => handleBlur('name')}
                            className={inputClass('name')}
                            placeholder=" "
                        />
                        <label htmlFor="name" className={labelClass('name')}>
                            Vendor Name <span className="text-red-400">*</span>
                        </label>
                        {hasError('name') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('name')}</p>
                        )}
                    </div>

                    {/* Category */}
                    <div className="col-span-1 relative">
                        <select
                            id="category"
                            value={data.category}
                            onChange={(e) => handleChange('category', e.target.value)}
                            className={`block px-4 pb-2.5 pt-5 pr-10 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 cursor-pointer transition-colors duration-200 ${hasError('category') ? 'border-red-400 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                        >
                            <option value="">Select Category</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 top-2">
                            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <label htmlFor="category" className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 ${hasError('category') ? 'text-red-500' : 'text-blue-600'}`}>
                            Category <span className="text-red-400">*</span>
                        </label>
                        {hasError('category') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('category')}</p>
                        )}
                    </div>

                    {/* Default Price */}
                    <div className="col-span-1 relative">
                        <input
                            type="number"
                            id="default_price"
                            value={data.default_price}
                            onChange={(e) => handleChange('default_price', e.target.value)}
                            onBlur={() => handleBlur('default_price')}
                            className={inputClass('default_price')}
                            placeholder=" "
                        />
                        <label htmlFor="default_price" className={labelClass('default_price')}>
                            Default Price (IDR)
                        </label>
                        {hasError('default_price') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('default_price')}</p>
                        )}
                    </div>

                    {/* Phone */}
                    <div className="col-span-1 relative">
                        <input
                            type="text"
                            id="contact_phone"
                            value={data.contact_phone}
                            onChange={(e) => handleChange('contact_phone', e.target.value)}
                            onBlur={() => handleBlur('contact_phone')}
                            className={inputClass('contact_phone')}
                            placeholder=" "
                        />
                        <label htmlFor="contact_phone" className={labelClass('contact_phone')}>
                            Phone Number
                        </label>
                    </div>

                    {/* Email */}
                    <div className="col-span-1 relative">
                        <input
                            type="email"
                            id="contact_email"
                            value={data.contact_email}
                            onChange={(e) => handleChange('contact_email', e.target.value)}
                            onBlur={() => handleBlur('contact_email')}
                            className={inputClass('contact_email')}
                            placeholder=" "
                        />
                        <label htmlFor="contact_email" className={labelClass('contact_email')}>
                            Email Address
                        </label>
                        {hasError('contact_email') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('contact_email')}</p>
                        )}
                    </div>

                    {/* Website */}
                    <div className="col-span-full relative">
                        <input
                            type="text"
                            id="website"
                            value={data.website}
                            onChange={(e) => handleChange('website', e.target.value)}
                            onBlur={() => handleBlur('website')}
                            className={inputClass('website')}
                            placeholder=" "
                        />
                        <label htmlFor="website" className={labelClass('website')}>
                            Website / Social Media
                        </label>
                    </div>

                    {/* Details */}
                    <div className="col-span-full relative">
                        <textarea
                            id="details"
                            value={data.details}
                            onChange={(e) => handleChange('details', e.target.value)}
                            className={`block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 transition-colors duration-200 peer h-32 border-gray-300 focus:ring-blue-500 focus:border-blue-500`}
                            placeholder=" "
                        />
                        <label htmlFor="details" className={`absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-blue-600`}>
                            Details / Notes
                        </label>
                    </div>

                    <div className="col-span-full pt-6 border-t border-gray-100 flex justify-between items-center">
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="px-4 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition font-medium text-sm"
                        >
                            Delete Vendor
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition font-medium disabled:opacity-75"
                        >
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
