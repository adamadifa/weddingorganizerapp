import React from 'react';
import { Head } from '@inertiajs/react';
import BrideMobileLayout from '@/Layouts/BrideMobileLayout';

export default function TimelineMobile({ timelines, weddingDate }) {

    // Format Time (HH:MM)
    const formatTime = (time) => {
        if (!time) return '';
        return time.substring(0, 5);
    };

    return (
        <BrideMobileLayout title="Wedding Timeline">
            <Head title="Timeline" />

            {/* Header - Colored Card Style (Purple Theme) */}
            <div className="bg-purple-600 rounded-[2rem] p-6 mx-2 mt-2 mb-8 text-white shadow-lg shadow-purple-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-10 -mb-10 blur-xl"></div>

                <div className="relative z-10">
                    <p className="text-purple-200 text-xs font-medium uppercase tracking-widest mb-1">The Big Day</p>
                    <h2 className="text-2xl font-bold mb-1">Wedding Timeline</h2>
                    <p className="text-purple-100 text-sm opacity-90">
                        {weddingDate ? new Date(weddingDate).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Date not set'}
                    </p>

                    <div className="flex items-center gap-3 mt-6">
                        <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                            <span className="text-xs font-medium">{timelines.length} Events</span>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                            <span className="text-xs font-medium">Completed</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timeline - Zigzag Layout */}
            <div className="px-4 pb-8 relative">
                {timelines.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <p className="text-gray-500 text-sm">No timeline events yet.</p>
                    </div>
                ) : (
                    <div className="relative">
                        {/* Central Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2"></div>

                        {timelines.map((item, index) => {
                            const isLeft = index % 2 === 0;
                            return (
                                <div key={item.id} className={`relative flex items-center mb-8 ${isLeft ? 'flex-row-reverse' : ''}`}>
                                    {/* Spacer for opposite side */}
                                    <div className="w-1/2"></div>

                                    {/* Dot on Center Line */}
                                    <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-[3px] border-purple-500 rounded-full z-10 shadow-sm"></div>

                                    {/* Content Card Side */}
                                    <div className={`w-1/2 ${isLeft ? 'pr-5' : 'pl-5'}`}>
                                        <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 relative group hover:border-purple-200 transition-all">
                                            {/* Connector Line */}
                                            <div className={`absolute top-1/2 -translate-y-1/2 w-5 h-[1px] bg-gray-200 ${isLeft ? '-right-5' : '-left-5'}`}></div>

                                            <div className={`flex flex-col gap-1 ${isLeft ? 'items-end text-right' : 'items-start text-left'}`}>
                                                <div className={`p-1.5 rounded-lg text-white shadow-sm flex-shrink-0 mb-1 inline-flex items-center justify-center ${index % 4 === 0 ? 'bg-purple-500' :
                                                        index % 4 === 1 ? 'bg-indigo-500' :
                                                            index % 4 === 2 ? 'bg-pink-500' :
                                                                'bg-blue-500'
                                                    }`}>
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                                </div>

                                                <h3 className="font-bold text-gray-800 text-xs leading-tight">{item.title}</h3>
                                                <span className="text-[10px] font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full inline-block">
                                                    {formatTime(item.start_time)}
                                                </span>

                                                {(item.location || item.pic) && (
                                                    <div className={`text-[9px] text-gray-400 mt-1 flex flex-col gap-0.5 ${isLeft ? 'items-end' : 'items-start'}`}>
                                                        {item.location && <span>📍 {item.location}</span>}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </BrideMobileLayout>
    );
}
