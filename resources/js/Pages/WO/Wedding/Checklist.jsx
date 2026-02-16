import React, { useState } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import AppLayout from '@/Layouts/AppLayout';
import { WOMenu } from '@/Config/Menus';

export default function Checklist({ wedding, checklists, templates }) {
    const { success } = usePage().props;
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    // Form for Create/Edit
    const { data, setData, post, put, delete: destroy, processing, errors, reset } = useForm({
        task_name: '',
        assigned_to: 'wo',
        days_before_wedding: '',
        notes: '',
        status: 'pending',
    });

    const openCreateModal = () => {
        setEditingTask(null);
        reset();
        setIsCreateModalOpen(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setData({
            task_name: task.task_name,
            assigned_to: task.assigned_to,
            days_before_wedding: task.days_before_wedding || '',
            notes: task.notes || '',
            status: task.is_completed ? 'completed' : 'pending',
        });
        setIsCreateModalOpen(true);
    };

    const closeCreateModal = () => {
        setIsCreateModalOpen(false);
        reset();
    };

    const submitTask = (e) => {
        e.preventDefault();
        if (editingTask) {
            put(route('wo.checklists.update', editingTask.id), {
                onSuccess: () => closeCreateModal(),
            });
        } else {
            post(route('wo.weddings.checklists.store', wedding.id), {
                onSuccess: () => closeCreateModal(),
            });
        }
    };

    const deleteTask = (task) => {
        if (confirm('Are you sure you want to delete this task?')) {
            router.delete(route('wo.checklists.destroy', task.id));
        }
    };

    const importTemplates = () => {
        if (confirm('Import all templates? This will add tasks from your templates to this wedding.')) {
            router.post(route('wo.weddings.checklists.import', wedding.id));
        }
    };

    const toggleStatus = (task) => {
        router.put(route('wo.checklists.update', task.id), {
            ...task,
            status: task.is_completed ? 'pending' : 'completed'
        }, {
            preserveScroll: true,
        });
    };

    const menuItems = WOMenu;

    return (
        <AppLayout theme="blue" menuItems={menuItems}>
            <Head title={`Manage Checklist - ${wedding.bride_name} & ${wedding.groom_name}`} />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {wedding.bride_name} & {wedding.groom_name}
                    </h2>
                    <p className="text-gray-500 text-sm">Manage checklist tasks.</p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={importTemplates}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg shadow-sm hover:bg-green-700 transition font-medium text-sm"
                    >
                        Import Templates
                    </button>
                    <button
                        onClick={openCreateModal}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition font-medium text-sm"
                    >
                        Add Task
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8">
                    <Link
                        href={route('wo.weddings.edit', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    >
                        Settings
                    </Link>
                    <Link
                        href={route('wo.weddings.checklists.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-blue-500 text-blue-600"
                    >
                        Checklist
                    </Link>
                    <Link
                        href={route('wo.weddings.timeline.index', wedding.id)}
                        className="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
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

            {success && (
                <div className="mb-4 bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
                    {success}
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Task Name</th>
                            <th className="p-4 font-semibold">Assigned To</th>
                            <th className="p-4 font-semibold">Due</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-100">
                        {checklists.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-gray-500">
                                    No tasks found. Import templates or create a new task.
                                </td>
                            </tr>
                        ) : (
                            checklists.map((task) => (
                                <tr key={task.id} className="hover:bg-gray-50 transition">
                                    <td className="p-4">
                                        <input
                                            type="checkbox"
                                            checked={task.is_completed}
                                            onChange={() => toggleStatus(task)}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                        />
                                    </td>
                                    <td className={`p-4 font-medium ${task.is_completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                                        {task.task_name}
                                        {task.notes && <div className="text-xs text-gray-500 mt-1 font-normal">{task.notes}</div>}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold
                                            ${task.assigned_to === 'wo' ? 'bg-purple-100 text-purple-700' : ''}
                                            ${task.assigned_to === 'bride' ? 'bg-pink-100 text-pink-700' : ''}
                                            ${task.assigned_to === 'groom' ? 'bg-blue-100 text-blue-700' : ''}
                                        `}>
                                            {task.assigned_to.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-600">
                                        {task.days_before_wedding ? `H-${task.days_before_wedding}` : '-'}
                                    </td>
                                    <td className="p-4 text-right space-x-2">
                                        <button
                                            onClick={() => openEditModal(task)}
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteTask(task)}
                                            className="text-red-500 hover:text-red-700 font-medium"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create/Edit Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">{editingTask ? 'Edit Task' : 'New Task'}</h3>
                        <form onSubmit={submitTask} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Task Name</label>
                                <input
                                    type="text"
                                    value={data.task_name}
                                    onChange={e => setData('task_name', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    required
                                />
                                {errors.task_name && <div className="text-red-500 text-xs mt-1">{errors.task_name}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
                                <select
                                    value={data.assigned_to}
                                    onChange={e => setData('assigned_to', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                >
                                    <option value="wo">Wedding Organizer</option>
                                    <option value="bride">Bride</option>
                                    <option value="groom">Groom</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Days Before Wedding (H-?)</label>
                                <input
                                    type="number"
                                    value={data.days_before_wedding}
                                    onChange={e => setData('days_before_wedding', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="e.g. 30"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                                <textarea
                                    value={data.notes}
                                    onChange={e => setData('notes', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    rows="3"
                                />
                            </div>

                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={closeCreateModal}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-75"
                                >
                                    {editingTask ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
