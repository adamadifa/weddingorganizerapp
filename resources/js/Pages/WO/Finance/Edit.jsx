import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';
import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { route } from 'ziggy-js';
import Swal from 'sweetalert2';

export default function Edit({ transaction, weddings }) {
    const { success } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        wedding_id: transaction.wedding_id || '',
        budget_item_id: transaction.budget_item_id || '',
        type: transaction.type || 'expense',
        amount: transaction.amount || '',
        transaction_date: transaction.transaction_date || '',
        payment_method: transaction.payment_method || '',
        notes: transaction.notes || '',
    });

    const [budgetItems, setBudgetItems] = useState([]);
    const [touched, setTouched] = useState({});
    const [clientErrors, setClientErrors] = useState({});

    useEffect(() => {
        if (data.wedding_id) {
            axios.get(route('wo.weddings.budget-items', data.wedding_id))
                .then(response => {
                    setBudgetItems(response.data);
                })
                .catch(error => {
                    console.error("Error fetching budget items:", error);
                    setBudgetItems([]);
                });
        } else {
            setBudgetItems([]);
        }
    }, [data.wedding_id]);

    const validateField = useCallback((name, value) => {
        let error = '';
        switch (name) {
            case 'wedding_id':
                if (!value) error = 'Please select a wedding.';
                break;
            case 'amount':
                if (!value) error = 'Amount is required.';
                else if (Number(value) <= 0) error = 'Amount must be greater than 0.';
                break;
            case 'transaction_date':
                if (!value) error = 'Date is required.';
                break;
            case 'payment_method':
                if (!value || !value.trim()) error = 'Payment method is required.';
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
        const allFields = ['wedding_id', 'amount', 'transaction_date', 'payment_method'];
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

        put(route('wo.finances.update', transaction.id));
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
                router.delete(route('wo.finances.destroy', transaction.id));
            }
        });
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title="Edit Transaction" />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Edit Transaction</h1>
                    <p className="text-gray-500 text-sm">Update transaction details.</p>
                </div>
                <Link
                    href={route('wo.finances.index')}
                    className="text-gray-600 hover:text-gray-900 font-medium"
                >
                    Back to Dashboard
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
                    {/* Wedding Selector */}
                    <div className="col-span-full md:col-span-2 relative">
                        <select
                            id="wedding_id"
                            value={data.wedding_id}
                            onChange={(e) => {
                                handleChange('wedding_id', e.target.value);
                                setData(values => ({ ...values, wedding_id: e.target.value, budget_item_id: '' }));
                            }}
                            onBlur={() => handleBlur('wedding_id')}
                            className={`block px-4 pb-2.5 pt-5 pr-10 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 cursor-pointer transition-colors duration-200 ${hasError('wedding_id') ? 'border-red-400 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                        >
                            <option value="">Select Wedding</option>
                            {weddings.map((w) => (
                                <option key={w.id} value={w.id}>{w.name}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 top-2">
                            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <label htmlFor="wedding_id" className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 ${hasError('wedding_id') ? 'text-red-500' : 'text-blue-600'}`}>
                            Related Wedding <span className="text-red-400">*</span>
                        </label>
                        {hasError('wedding_id') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('wedding_id')}</p>
                        )}
                    </div>

                    {/* Transaction Type */}
                    <div className="col-span-full">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => setData('type', 'income')}
                                className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 transition-all ${data.type === 'income' ? 'bg-green-50 border-green-200 text-green-700 shadow-sm ring-1 ring-green-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11l5-5m0 0l5 5m-5-5v12"></path></svg>
                                Income
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('type', 'expense')}
                                className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 transition-all ${data.type === 'expense' ? 'bg-red-50 border-red-200 text-red-700 shadow-sm ring-1 ring-red-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 13l-5 5m0 0l-5-5m5 5V6"></path></svg>
                                Expense
                            </button>
                        </div>
                    </div>

                    {/* Budget Item Selector (Conditional) */}
                    {data.wedding_id && data.type === 'expense' && (
                        <div className="col-span-full relative">
                            <select
                                id="budget_item_id"
                                value={data.budget_item_id}
                                onChange={(e) => setData('budget_item_id', e.target.value)}
                                className="block px-4 pb-2.5 pt-5 pr-10 w-full text-sm text-gray-900 bg-white rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer transition-colors duration-200"
                            >
                                <option value="">-- General Expense --</option>
                                {budgetItems.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name} (Paid: {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.paid_amount)} / Cost: {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.actual_cost)})
                                    </option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 top-2">
                                <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <label htmlFor="budget_item_id" className="absolute text-sm text-blue-600 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1">
                                Link to Budget Item (Optional)
                            </label>
                            <p className="text-xs text-gray-500 mt-1 ml-1">If selected, this amount will update the paid status of the budget item.</p>
                        </div>
                    )}

                    {/* Amount */}
                    <div className="col-span-1 relative">
                        <input
                            type="number"
                            id="amount"
                            value={data.amount}
                            onChange={(e) => handleChange('amount', e.target.value)}
                            onBlur={() => handleBlur('amount')}
                            className={inputClass('amount')}
                            placeholder=" "
                        />
                        <label htmlFor="amount" className={labelClass('amount')}>
                            Amount (IDR) <span className="text-red-400">*</span>
                        </label>
                        {hasError('amount') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('amount')}</p>
                        )}
                    </div>

                    {/* Date */}
                    <div className="col-span-1 relative">
                        <input
                            type="date"
                            id="transaction_date"
                            value={data.transaction_date}
                            onChange={(e) => handleChange('transaction_date', e.target.value)}
                            onBlur={() => handleBlur('transaction_date')}
                            className={inputClass('transaction_date')}
                            placeholder=" "
                        />
                        <label htmlFor="transaction_date" className={labelClass('transaction_date')}>
                            Date <span className="text-red-400">*</span>
                        </label>
                        {hasError('transaction_date') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('transaction_date')}</p>
                        )}
                    </div>

                    {/* Payment Method */}
                    <div className="col-span-full relative">
                        <input
                            type="text"
                            id="payment_method"
                            value={data.payment_method}
                            onChange={(e) => handleChange('payment_method', e.target.value)}
                            onBlur={() => handleBlur('payment_method')}
                            className={inputClass('payment_method')}
                            placeholder=" "
                        />
                        <label htmlFor="payment_method" className={labelClass('payment_method')}>
                            Payment Method <span className="text-red-400">*</span>
                        </label>
                        {hasError('payment_method') && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">{errorIcon}{getError('payment_method')}</p>
                        )}
                    </div>

                    {/* Notes */}
                    <div className="col-span-full relative">
                        <textarea
                            id="notes"
                            value={data.notes}
                            onChange={(e) => handleChange('notes', e.target.value)}
                            className={`block px-4 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-white rounded-lg border appearance-none focus:outline-none focus:ring-2 transition-colors duration-200 peer h-32 border-gray-300 focus:ring-blue-500 focus:border-blue-500`}
                            placeholder=" "
                        />
                        <label htmlFor="notes" className={`absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 bg-white px-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-blue-600`}>
                            Notes / Description
                        </label>
                    </div>

                    <div className="col-span-full pt-6 border-t border-gray-100 flex justify-between items-center">
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="px-4 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition font-medium text-sm"
                        >
                            Delete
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
