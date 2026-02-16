import React, { useState, useCallback } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Edit({ template }) {
    const { success } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        task_name: template.task_name || '',
        assigned_to: template.assigned_to || 'wo',
        days_before_wedding: template.days_before_wedding === 0 ? '0' : (template.days_before_wedding || ''),
        notes: template.notes || '',
    });

    const [touched, setTouched] = useState({});
    const [clientErrors, setClientErrors] = useState({});

    const validateField = useCallback((name, value) => {
        let error = '';
        switch (name) {
            case 'task_name':
                if (!value || !value.trim()) error = 'Task name is required.';
                else if (value.trim().length < 3) error = 'Minimum 3 characters.';
                break;
            case 'days_before_wedding':
                if (!value && value !== 0 && value !== '0') error = 'Days before wedding is required.';
                else if (Number(value) < 0) error = 'Cannot be negative.';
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
        const allFields = ['task_name', 'days_before_wedding'];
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

        put(route('wo.checklist-templates.update', template.id));
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="Edit Template" />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Edit Template</h2>
                    <p className="text-gray-500 text-sm">{template.task_name}</p>
                </div>
                <Link
                    href={route('wo.checklist-templates.index')}
                    className="text-gray-600 hover:text-gray-900 font-medium"
                >
                    Back to Templates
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
                    <div className="col-span-1 relative">
                        <input
                            type="text"
                            id="task_name"
                            value={data.task_name}
                            onChange={e => handleChange('task_name', e.target.value)}
                            onBlur={() => handleBlur('task_name')}
                            className={inputClass('task_name')}
                            placeholder=" "
                        />
                        <label htmlFor="task_name" className={labelClass('task_name')}>
                            Task Name <span className="text-red-400">*</span>
                        </label>
                        {hasError('task_name') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('task_name')}</p>
                        )}
                    </div>

                    <div className="col-span-1 relative">
                        <select
                            id="assigned_to"
                            value={data.assigned_to}
                            onChange={e => handleChange('assigned_to', e.target.value)}
                            className="block px-4 pb-2.5 pt-5 pr-10 w-full text-sm text-gray-900 bg-white rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer transition-colors duration-200"
                        >
                            <option value="wo">Wedding Organizer</option>
                            <option value="bride">Bride</option>
                            <option value="groom">Groom</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <label htmlFor="assigned_to" className="absolute text-sm text-blue-600 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1">
                            Assigned To
                        </label>
                    </div>

                    <div className="col-span-1 relative">
                        <input
                            type="number"
                            id="days_before_wedding"
                            value={data.days_before_wedding}
                            onChange={e => handleChange('days_before_wedding', e.target.value)}
                            onBlur={() => handleBlur('days_before_wedding')}
                            className={inputClass('days_before_wedding')}
                            placeholder=" "
                        />
                        <label htmlFor="days_before_wedding" className={labelClass('days_before_wedding')}>
                            Days Before Wedding (H-) <span className="text-red-400">*</span>
                        </label>
                        {hasError('days_before_wedding') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('days_before_wedding')}</p>
                        )}
                    </div>

                    <div className="md:col-span-2 relative">
                        <textarea
                            id="notes"
                            value={data.notes}
                            onChange={e => handleChange('notes', e.target.value)}
                            className={`block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 transition-colors duration-200 peer h-32 border-gray-300 focus:ring-blue-500 focus:border-blue-500`}
                            placeholder=" "
                        />
                        <label htmlFor="notes" className={`absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-blue-600`}>
                            Notes (Optional)
                        </label>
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
