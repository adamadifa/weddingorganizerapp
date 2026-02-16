import React, { useState, useCallback } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';
import Swal from 'sweetalert2';

export default function Index({ wedding, timelines }) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        id: null,
        title: '',
        start_time: '',
        end_time: '',
        location: '',
        pic: '',
        description: '',
    });

    const [isEditing, setIsEditing] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [touched, setTouched] = useState({});
    const [clientErrors, setClientErrors] = useState({});

    // Validation Logic
    const validateField = useCallback((name, value) => {
        let error = '';
        switch (name) {
            case 'title':
                if (!value || !value.trim()) error = 'Activity title is required.';
                break;
            case 'start_time':
                if (!value) error = 'Start time is required.';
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

    const openModal = (timeline = null) => {
        clearErrors();
        setTouched({});
        setClientErrors({});
        if (timeline) {
            setIsEditing(true);
            setData({
                id: timeline.id,
                title: timeline.title,
                start_time: timeline.start_time ? timeline.start_time.substring(0, 5) : '',
                end_time: timeline.end_time ? timeline.end_time.substring(0, 5) : '',
                location: timeline.location || '',
                pic: timeline.pic || '',
                description: timeline.description || '',
            });
        } else {
            setIsEditing(false);
            reset();
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        reset();
    };

    const submit = (e) => {
        e.preventDefault();

        const allFields = ['title', 'start_time'];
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

        if (isEditing) {
            put(route('wo.timeline.update', data.id), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route('wo.weddings.timeline.store', wedding.id), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = (id) => {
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
                router.delete(route('wo.timeline.destroy', id));
            }
        });
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title={`Wedding Timeline - ${wedding.bride_name} & ${wedding.groom_name}`} />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {wedding.bride_name} & {wedding.groom_name}
                    </h2>
                    <p className="text-gray-500 text-sm">Wedding Date: {new Date(wedding.wedding_date).toLocaleDateString()}</p>
                </div>
                <Link
                    href={route('wo.weddings.index')}
                    className="text-gray-600 hover:text-gray-900 font-medium"
                >
                    Back to Weddings
                </Link>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8 overflow-x-auto">
                    <Link
                        href={route('wo.weddings.edit', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Settings
                    </Link>
                    <Link
                        href={route('wo.weddings.checklists.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Checklist
                    </Link>
                    <Link
                        href={route('wo.weddings.timeline.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-blue-500 text-blue-600"
                    >
                        Timeline
                    </Link>
                    <Link
                        href={route('wo.weddings.guests.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Guests
                    </Link>
                    <Link
                        href={route('wo.weddings.budget.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Budget
                    </Link>
                    <Link
                        href={route('wo.weddings.vendors.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Vendors
                    </Link>
                </nav>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Rundown / Timeline</h3>
                        <p className="text-gray-500 text-sm">Manage the schedule for the wedding day.</p>
                    </div>
                    <button
                        onClick={() => openModal()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                        Add Event
                    </button>
                </div>

                <div className="relative border-l border-gray-200 ml-3 space-y-8">
                    {timelines.length === 0 ? (
                        <div className="ml-6 py-8 text-center text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                            No timeline events yet. Click "Add Event" to start planning the day.
                        </div>
                    ) : (
                        timelines.map((item, index) => (
                            <div key={item.id} className="mb-8 ml-6 relative group">
                                <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-9 ring-8 ring-white">
                                    <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
                                </span>
                                <div className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm hover:shadow-md transition">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-baseline gap-2">
                                                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                                                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                                                    {item.start_time ? item.start_time.substring(0, 5) : ''}
                                                    {item.end_time ? ` - ${item.end_time.substring(0, 5)}` : ''}
                                                </span>
                                            </div>
                                            {item.location && (
                                                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                    {item.location}
                                                </p>
                                            )}
                                            {item.pic && (
                                                <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                                    PIC: {item.pic}
                                                </p>
                                            )}
                                            {item.description && (
                                                <p className="text-gray-600 mt-2 text-sm">{item.description}</p>
                                            )}
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openModal(item)}
                                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                title="Edit"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                                                title="Delete"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-800">
                                {isEditing ? 'Edit Event' : 'New Event'}
                            </h3>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        <form onSubmit={submit} className="p-6 space-y-6" noValidate>
                            {/* Time Fields */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Time Duration</label>
                                <div className="flex gap-4">
                                    <div className="flex-1 relative">
                                        <input
                                            type="time"
                                            id="start_time"
                                            value={data.start_time}
                                            onChange={e => handleChange('start_time', e.target.value)}
                                            onBlur={() => handleBlur('start_time')}
                                            className={inputClass('start_time')}
                                        />
                                        <label htmlFor="start_time" className={labelClass('start_time')}>
                                            Start Time <span className="text-red-400">*</span>
                                        </label>
                                        {hasError('start_time') && (
                                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('start_time')}</p>
                                        )}
                                    </div>
                                    <div className="flex-1 relative">
                                        <input
                                            type="time"
                                            id="end_time"
                                            value={data.end_time}
                                            onChange={e => handleChange('end_time', e.target.value)}
                                            onBlur={() => handleBlur('end_time')}
                                            className={inputClass('end_time')}
                                        />
                                        <label htmlFor="end_time" className={labelClass('end_time')}>
                                            End Time
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Title */}
                            <div className="relative">
                                <input
                                    type="text"
                                    id="title"
                                    value={data.title}
                                    onChange={e => handleChange('title', e.target.value)}
                                    onBlur={() => handleBlur('title')}
                                    className={inputClass('title')}
                                    placeholder=" "
                                />
                                <label htmlFor="title" className={labelClass('title')}>
                                    Activity Title <span className="text-red-400">*</span>
                                </label>
                                {hasError('title') && (
                                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('title')}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {/* Location */}
                                <div className="relative">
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

                                {/* PIC */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="pic"
                                        value={data.pic}
                                        onChange={e => handleChange('pic', e.target.value)}
                                        onBlur={() => handleBlur('pic')}
                                        className={inputClass('pic')}
                                        placeholder=" "
                                    />
                                    <label htmlFor="pic" className={labelClass('pic')}>
                                        PIC (Person In Charge)
                                    </label>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="relative">
                                <textarea
                                    id="description"
                                    value={data.description}
                                    onChange={e => handleChange('description', e.target.value)}
                                    className="block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 peer h-24"
                                    placeholder=" "
                                />
                                <label htmlFor="description" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-blue-600">
                                    Description / Notes
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium disabled:opacity-75"
                                >
                                    {processing ? 'Saving...' : (isEditing ? 'Update Event' : 'Save Event')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
