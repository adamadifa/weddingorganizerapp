import React, { useState, useCallback } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Edit({ package: pkg }) {
    const { success } = usePage().props;

    // Handle initial features: could be array or object (if KeyValue used)
    const initialFeatures = Array.isArray(pkg.features)
        ? pkg.features
        : (pkg.features ? Object.values(pkg.features) : ['']);

    const { data, setData, put, processing, errors } = useForm({
        name: pkg.name || '',
        price: pkg.price || '',
        description: pkg.description || '',
        capacity: pkg.capacity || '',
        features: initialFeatures.length > 0 ? initialFeatures : [''],
    });

    const [touched, setTouched] = useState({});
    const [clientErrors, setClientErrors] = useState({});

    const validateField = useCallback((name, value) => {
        let error = '';
        switch (name) {
            case 'name':
                if (!value || !value.trim()) error = 'Package name is required.';
                else if (value.trim().length < 3) error = 'Minimum 3 characters.';
                break;
            case 'price':
                if (!value) error = 'Price is required.';
                else if (Number(value) < 0) error = 'Price cannot be negative.';
                break;
            case 'capacity':
                if (value && Number(value) < 0) error = 'Capacity cannot be negative.';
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

    const addFeature = () => {
        setData('features', [...data.features, '']);
    };

    const removeFeature = (index) => {
        const newFeatures = data.features.filter((_, i) => i !== index);
        setData('features', newFeatures);
    };

    const updateFeature = (index, value) => {
        const newFeatures = [...data.features];
        newFeatures[index] = value;
        setData('features', newFeatures);
    };

    const submit = (e) => {
        e.preventDefault();
        const allFields = ['name', 'price', 'capacity'];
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

        put(route('wo.packages.update', pkg.id));
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title={`Edit Package - ${pkg.name}`} />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Edit Package</h2>
                    <p className="text-gray-500 text-sm">Update package details.</p>
                </div>
                <Link
                    href={route('wo.packages.index')}
                    className="text-gray-600 hover:text-gray-900 font-medium"
                >
                    Back to Packages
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
                    <div className="md:col-span-1 relative">
                        <input
                            type="text"
                            id="name"
                            value={data.name}
                            onChange={e => handleChange('name', e.target.value)}
                            onBlur={() => handleBlur('name')}
                            className={inputClass('name')}
                            placeholder=" "
                        />
                        <label htmlFor="name" className={labelClass('name')}>
                            Package Name <span className="text-red-400">*</span>
                        </label>
                        {hasError('name') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('name')}</p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="number"
                            id="price"
                            value={data.price}
                            onChange={e => handleChange('price', e.target.value)}
                            onBlur={() => handleBlur('price')}
                            className={inputClass('price')}
                            placeholder=" "
                        />
                        <label htmlFor="price" className={labelClass('price')}>
                            Price (IDR) <span className="text-red-400">*</span>
                        </label>
                        {hasError('price') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('price')}</p>
                        )}
                    </div>

                    <div className="md:col-span-1 relative">
                        <input
                            type="number"
                            id="capacity"
                            value={data.capacity}
                            onChange={e => handleChange('capacity', e.target.value)}
                            onBlur={() => handleBlur('capacity')}
                            className={inputClass('capacity')}
                            placeholder=" "
                        />
                        <label htmlFor="capacity" className={labelClass('capacity')}>
                            Capacity (Pax)
                        </label>
                        {hasError('capacity') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('capacity')}</p>
                        )}
                    </div>

                    <div className="md:col-span-2 relative">
                        <textarea
                            id="description"
                            value={data.description}
                            onChange={e => handleChange('description', e.target.value)}
                            className={`block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 transition-colors duration-200 peer h-32 border-gray-300 focus:ring-blue-500 focus:border-blue-500`}
                            placeholder=" "
                        />
                        <label htmlFor="description" className={`absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-blue-600`}>
                            Description
                        </label>
                    </div>

                    {/* Features Dynamic List */}
                    <div className="col-span-full border-t border-gray-100 pt-4">
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Package Features</label>
                        <div className="space-y-3">
                            {data.features.map((feature, index) => (
                                <div key={index} className="flex gap-2 items-center">
                                    <div className="relative flex-1">
                                        <input
                                            type="text"
                                            value={feature}
                                            onChange={e => updateFeature(index, e.target.value)}
                                            className="block px-4 py-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                            placeholder={`Feature ${index + 1}`}
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeFeature(index)}
                                        className="text-gray-400 hover:text-red-500 p-2 transition-colors"
                                        title="Remove feature"
                                        disabled={data.features.length === 1 && !feature}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={addFeature}
                            className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 py-1.5 px-3 rounded-lg hover:bg-blue-50 transition-colors w-max"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                            Add Feature
                        </button>
                    </div>

                    <div className="col-span-full pt-6 border-t border-gray-100 flex justify-end">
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
