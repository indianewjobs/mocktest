import React from 'react';
import { FileQuestion } from 'lucide-react';

export const EmptyState = ({
    title,
    description,
    action,
}: {
    title: string;
    description: string;
    action?: React.ReactNode;
}) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
            <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                <FileQuestion className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
            <p className="text-sm text-slate-500 max-w-sm mb-6">{description}</p>
            {action && <div>{action}</div>}
        </div>
    );
};
