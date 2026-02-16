import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react'; // Ensure 'router' is imported correctly for manual visits if needed, though useForm handles submissions
import BrideLayout from '@/Layouts/BrideLayout';

export default function Index({ checklists }) {
    // Group checklists by status for better UI organization
    const todoItems = checklists.filter(item => !item.is_completed);
    const completedItems = checklists.filter(item => item.is_completed);

    const toggleStatus = (item) => {
        router.put(`/checklist/${item.id}`, {
            is_completed: !item.is_completed,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                // Optional: Show toast notification
            }
        });
    };

    return (
        <BrideLayout>
            <Head title="My Checklist" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">My Checklist</h2>
                <p className="text-gray-500 text-sm">Keep track of everything you need to do for your big day.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* To-Do Column */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800 flex items-center">
                                <span className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                                </span>
                                To-Do ({todoItems.length})
                            </h3>
                        </div>

                        {todoItems.length === 0 ? (
                            <div className="text-center py-10 text-gray-400">
                                <p>No pending tasks! You're all caught up.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {todoItems.map((item) => (
                                    <div key={item.id} className="flex items-start p-4 hover:bg-gray-50 rounded-xl border border-gray-100 transition group cursor-pointer" onClick={() => toggleStatus(item)}>
                                        <div className="flex-shrink-0 mt-1 cursor-pointer">
                                            <div className="w-5 h-5 border-2 border-gray-300 rounded-md group-hover:border-rose-500 transition flex items-center justify-center">
                                            </div>
                                        </div>
                                        <div className="ml-4 flex-1">
                                            <div className="flex justify-between">
                                                <p className="font-semibold text-gray-800 group-hover:text-rose-600 transition">{item.task_name}</p>
                                                {item.due_date && (
                                                    <span className={`text-xs px-2 py-1 rounded-full ${new Date(item.due_date) < new Date() ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                                                        {new Date(item.due_date).toLocaleDateString()}
                                                    </span>
                                                )}
                                            </div>
                                            {item.notes && <p className="text-sm text-gray-500 mt-1">{item.notes}</p>}
                                            <div className="mt-2 flex items-center gap-2">
                                                {item.assigned_to && (
                                                    <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">
                                                        {item.assigned_to === 'bride' ? 'Bride' : item.assigned_to === 'groom' ? 'Groom' : 'WO'}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Completed Column */}
                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 opacity-90">
                        <h3 className="text-lg font-bold text-gray-600 mb-6 flex items-center">
                            <span className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            </span>
                            Completed ({completedItems.length})
                        </h3>

                        {completedItems.length === 0 ? (
                            <div className="text-center py-6 text-gray-400 text-sm">
                                <p>Start checking off tasks to see them here.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {completedItems.map((item) => (
                                    <div key={item.id} className="flex items-start p-3 bg-white rounded-lg border border-gray-200 opacity-60 hover:opacity-100 transition cursor-pointer" onClick={() => toggleStatus(item)}>
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="w-5 h-5 bg-green-500 border-2 border-green-500 rounded-md flex items-center justify-center text-white">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                            </div>
                                        </div>
                                        <div className="ml-3">
                                            <p className="font-medium text-gray-800 line-through decoration-gray-400">{item.task_name}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </BrideLayout>
    );
}
