import React, { useState, useCallback } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function Create({ packages }) {
    const { data, setData, post, processing, errors } = useForm({
        bride_name: '',
        groom_name: '',
        wedding_date: '',
        package_id: '',
        bride_email: '',
        groom_email: '',
        bride_phone: '',
        groom_phone: '',
        location: '',
        budget_total: '',
        guest_count: '',
    });

    const [touched, setTouched] = useState({});
    const [clientErrors, setClientErrors] = useState({});

    // Validation rules
    const validateField = useCallback((name, value) => {
        let error = '';
        switch (name) {
            case 'bride_name':
                if (!value || !value.trim()) error = 'Bride name is required.';
                else if (value.trim().length < 2) error = 'Minimum 2 characters.';
                break;
            case 'groom_name':
                if (!value || !value.trim()) error = 'Groom name is required.';
                else if (value.trim().length < 2) error = 'Minimum 2 characters.';
                break;
            case 'bride_email':
                if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                    error = 'Invalid email format.';
                break;
            case 'groom_email':
                if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                    error = 'Invalid email format.';
                break;
            case 'bride_phone':
                if (value && !/^[0-9+\-\s()]{8,15}$/.test(value))
                    error = 'Invalid phone number.';
                break;
            case 'groom_phone':
                if (value && !/^[0-9+\-\s()]{8,15}$/.test(value))
                    error = 'Invalid phone number.';
                break;
            case 'wedding_date':
                if (!value) error = 'Wedding date is required.';
                break;
            case 'package_id':
                if (!value) error = 'Please select a package.';
                break;
            case 'budget_total':
                if (value && Number(value) < 0) error = 'Budget cannot be negative.';
                break;
            case 'guest_count':
                if (value && Number(value) < 0) error = 'Guest count cannot be negative.';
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
        // If already touched, validate on change too (realtime)
        if (touched[name]) {
            const error = validateField(name, value);
            setClientErrors(prev => ({ ...prev, [name]: error }));
        }
    };

    // Get error for a field (client-side first, then server-side)
    const getError = (name) => clientErrors[name] || errors[name] || '';
    const hasError = (name) => touched[name] && !!getError(name);

    // Dynamic input classes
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

    const submit = (e) => {
        e.preventDefault();
        // Validate all fields before submit
        const allFields = Object.keys(data);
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
        if (hasAny) return; // Don't submit if client errors
        post(route('wo.weddings.store'));
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="Add Wedding" />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Add New Wedding</h2>
                    <p className="text-gray-500 text-sm">Create a new wedding project.</p>
                </div>
                <Link
                    href={route('wo.weddings.index')}
                    className="text-gray-600 hover:text-gray-900 font-medium"
                >
                    Back to Weddings
                </Link>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-4xl">
                <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4" noValidate>
                    {/* Couple Info */}
                    <div className="col-span-full md:col-span-1 relative">
                        <input
                            type="text"
                            id="bride_name"
                            value={data.bride_name}
                            onChange={e => handleChange('bride_name', e.target.value)}
                            onBlur={() => handleBlur('bride_name')}
                            className={inputClass('bride_name')}
                            placeholder=" "
                        />
                        <label htmlFor="bride_name" className={labelClass('bride_name')}>
                            Bride Name <span className="text-red-400">*</span>
                        </label>
                        {hasError('bride_name') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('bride_name')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="text"
                            id="groom_name"
                            value={data.groom_name}
                            onChange={e => handleChange('groom_name', e.target.value)}
                            onBlur={() => handleBlur('groom_name')}
                            className={inputClass('groom_name')}
                            placeholder=" "
                        />
                        <label htmlFor="groom_name" className={labelClass('groom_name')}>
                            Groom Name <span className="text-red-400">*</span>
                        </label>
                        {hasError('groom_name') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('groom_name')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="email"
                            id="bride_email"
                            value={data.bride_email}
                            onChange={e => handleChange('bride_email', e.target.value)}
                            onBlur={() => handleBlur('bride_email')}
                            className={inputClass('bride_email')}
                            placeholder=" "
                        />
                        <label htmlFor="bride_email" className={labelClass('bride_email')}>
                            Bride Email (Optional)
                        </label>
                        {hasError('bride_email') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('bride_email')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="email"
                            id="groom_email"
                            value={data.groom_email}
                            onChange={e => handleChange('groom_email', e.target.value)}
                            onBlur={() => handleBlur('groom_email')}
                            className={inputClass('groom_email')}
                            placeholder=" "
                        />
                        <label htmlFor="groom_email" className={labelClass('groom_email')}>
                            Groom Email (Optional)
                        </label>
                        {hasError('groom_email') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('groom_email')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="text"
                            id="bride_phone"
                            value={data.bride_phone}
                            onChange={e => handleChange('bride_phone', e.target.value)}
                            onBlur={() => handleBlur('bride_phone')}
                            className={inputClass('bride_phone')}
                            placeholder=" "
                        />
                        <label htmlFor="bride_phone" className={labelClass('bride_phone')}>
                            Bride Phone
                        </label>
                        {hasError('bride_phone') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('bride_phone')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="text"
                            id="groom_phone"
                            value={data.groom_phone}
                            onChange={e => handleChange('groom_phone', e.target.value)}
                            onBlur={() => handleBlur('groom_phone')}
                            className={inputClass('groom_phone')}
                            placeholder=" "
                        />
                        <label htmlFor="groom_phone" className={labelClass('groom_phone')}>
                            Groom Phone
                        </label>
                        {hasError('groom_phone') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('groom_phone')}
                            </p>
                        )}
                    </div>

                    {/* Wedding Details */}
                    <div className="col-span-full border-t border-gray-100 pt-4 mt-2">
                        <h3 className="text-base font-semibold text-gray-800 mb-2">Wedding Details</h3>
                    </div>

                    <div className="md:col-span-1 relative">
                        <DatePicker
                            id="wedding_date"
                            selected={data.wedding_date ? new Date(data.wedding_date) : null}
                            onChange={(date) => {
                                if (date) {
                                    const yyyy = date.getFullYear();
                                    const mm = String(date.getMonth() + 1).padStart(2, '0');
                                    const dd = String(date.getDate()).padStart(2, '0');
                                    const val = `${yyyy}-${mm}-${dd}`;
                                    handleChange('wedding_date', val);
                                } else {
                                    handleChange('wedding_date', '');
                                }
                            }}
                            onBlur={() => handleBlur('wedding_date')}
                            dateFormat="dd MMMM yyyy"
                            placeholderText=" "
                            className={`block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 transition-colors duration-200 peer ${hasError('wedding_date')
                                ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
                                : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                                }`}
                            calendarClassName="shadow-xl border-0 rounded-xl"
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                            isClearable
                            autoComplete="off"
                        />
                        <label htmlFor="wedding_date" className={`absolute text-sm duration-300 transform top-4 z-10 origin-[0] left-4 bg-white px-1 ${data.wedding_date
                            ? `-translate-y-4 scale-75 ${hasError('wedding_date') ? 'text-red-500' : 'text-blue-600'}`
                            : `-translate-y-4 scale-75 ${hasError('wedding_date') ? 'text-red-500' : 'text-gray-500'} peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-blue-600`
                            }`}>
                            Wedding Date <span className="text-red-400">*</span>
                        </label>
                        {hasError('wedding_date') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('wedding_date')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <select
                            id="package_id"
                            value={data.package_id}
                            onChange={e => handleChange('package_id', e.target.value)}
                            onBlur={() => handleBlur('package_id')}
                            className={`block px-4 pb-2.5 pt-5 pr-10 w-full text-sm bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 cursor-pointer transition-colors duration-200 ${hasError('package_id')
                                ? 'border-red-400 focus:ring-red-500 focus:border-red-500 text-gray-900'
                                : data.package_id
                                    ? 'text-gray-900 border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                                    : 'text-gray-400 border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                                }`}
                        >
                            <option value="" disabled>Select a package...</option>
                            {packages.map(pkg => (
                                <option key={pkg.id} value={pkg.id} className="text-gray-900">
                                    {pkg.name} ({pkg.price?.toLocaleString()} - {pkg.capacity} pax)
                                </option>
                            ))}
                        </select>
                        {/* Custom Chevron */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <label htmlFor="package_id" className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 ${hasError('package_id') ? 'text-red-500' : 'text-blue-600'
                            }`}>
                            Package <span className="text-red-400">*</span>
                        </label>
                        {hasError('package_id') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('package_id')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="text"
                            id="location"
                            value={data.location}
                            onChange={e => handleChange('location', e.target.value)}
                            onBlur={() => handleBlur('location')}
                            className={inputClass('location')}
                            placeholder=" "
                        />
                        <label htmlFor="location" className={labelClass('location')}>
                            Location
                        </label>
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="number"
                            id="budget"
                            value={data.budget_total}
                            onChange={e => handleChange('budget_total', e.target.value)}
                            onBlur={() => handleBlur('budget_total')}
                            className={inputClass('budget_total')}
                            placeholder=" "
                        />
                        <label htmlFor="budget" className={labelClass('budget_total')}>
                            Estimated Budget
                        </label>
                        {hasError('budget_total') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('budget_total')}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="number"
                            id="guest_count"
                            value={data.guest_count}
                            onChange={e => handleChange('guest_count', e.target.value)}
                            onBlur={() => handleBlur('guest_count')}
                            className={inputClass('guest_count')}
                            placeholder=" "
                        />
                        <label htmlFor="guest_count" className={labelClass('guest_count')}>
                            Guest Count
                        </label>
                        {hasError('guest_count') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                {getError('guest_count')}
                            </p>
                        )}
                    </div>

                    <div className="col-span-full pt-6 border-t border-gray-100 flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition font-medium disabled:opacity-75"
                        >
                            {processing ? 'Creating...' : 'Create Wedding'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
