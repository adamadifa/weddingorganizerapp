import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import BrideMobileLayout from '@/Layouts/BrideMobileLayout';
import Swal from 'sweetalert2';

export default function ChecklistMobile({ checklists }) {
    const [activeTab, setActiveTab] = useState('todo'); // 'todo' or 'completed'

    // Group checklists
    const todoItems = checklists.filter(item => !item.is_completed);
    const completedItems = checklists.filter(item => item.is_completed);

    const toggleStatus = (item) => {
        router.put(`/checklist/${item.id}`, {
            is_completed: !item.is_completed,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                // Toast handled by layout if implemented or just UI update
            }
        });
    };

    return (
        <BrideMobileLayout title="My Tasks">
            <Head title="Checklist" />

            {/* Tabs */}
            <div className="flex p-1 bg-gray-100 rounded-xl mb-6 mx-1">
                <button
                    onClick={() => setActiveTab('todo')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${activeTab === 'todo'
                            ? 'bg-white text-purple-600 shadow-sm ring-1 ring-black/5'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    To-Do ({todoItems.length})
                </button>
                <button
                    onClick={() => setActiveTab('completed')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${activeTab === 'completed'
                            ? 'bg-white text-green-600 shadow-sm ring-1 ring-black/5'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    Done ({completedItems.length})
                </button>
            </div>

            {/* List Content */}
            <div className="space-y-3 pb-6">
                {activeTab === 'todo' ? (
                    todoItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                            <h3 className="text-gray-800 font-medium">All Caught Up!</h3>
                            <p className="text-gray-500 text-sm mt-1">No pending tasks for now.</p>
                        </div>
                    ) : (
                        todoItems.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => toggleStatus(item)}
                                className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm active:scale-[0.98] transition-all cursor-pointer flex items-start gap-4"
                            >
                                <div className="mt-1 flex-shrink-0">
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-purple-500"></div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-medium text-gray-800 text-sm leading-tight">{item.task_name}</h4>
                                        {item.due_date && (
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap ml-2 ${new Date(item.due_date) < new Date() ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-500'
                                                }`}>
                                                {new Date(item.due_date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                            </span>
                                        )}
                                    </div>
                                    {item.notes && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.notes}</p>}
                                    <div className="mt-2 flex items-center gap-2">
                                        {item.assigned_to && (
                                            <span className="text-[10px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded-md font-medium capitalize">
                                                {item.assigned_to}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )
                ) : (
                    completedItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                            </div>
                            <h3 className="text-gray-800 font-medium">No Completed Tasks</h3>
                            <p className="text-gray-500 text-sm mt-1">Start checking off items from your list.</p>
                        </div>
                    ) : (
                        completedItems.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => toggleStatus(item)}
                                className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-start gap-4 opacity-75 grayscale-[0.5]"
                            >
                                <div className="mt-1 flex-shrink-0">
                                    <div className="w-5 h-5 rounded-full bg-green-500 border-2 border-green-500 flex items-center justify-center">
                                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-gray-500 line-through text-sm">{item.task_name}</h4>
                                    {item.completed_at && (
                                        <p className="text-[10px] text-gray-400 mt-1">
                                            Done {new Date(item.completed_at).toLocaleDateString()}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))
                    )
                )}
            </div>

            {/* FAB for Add Task (User can't add own tasks yet in this model? The code implied WO assigns tasks, but maybe we allow it? 
                The current Index.jsx doesn't have an Add button. I will respect that. 
            */}
        </BrideMobileLayout>
    );
}
