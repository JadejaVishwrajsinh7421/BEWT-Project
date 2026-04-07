import React from 'react';
import { AlertTriangle } from 'lucide-react';

/**
 * ConfirmDialog – inline confirmation component.
 * Usage:
 *   <ConfirmDialog
 *     message="Delete this item?"
 *     onConfirm={() => doDelete()}
 *     onCancel={() => setConfirmId(null)}
 *   />
 */
const ConfirmDialog = ({ message = 'Are you sure?', onConfirm, onCancel }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
        <div className="glass-card p-6 w-full max-w-sm shadow-2xl">
            <div className="flex items-start gap-3 mb-5">
                <AlertTriangle className="w-6 h-6 text-yellow-500 mt-0.5" />
                <div>
                    <h3 className="text-white font-semibold text-base mb-1">Confirm Delete</h3>
                    <p className="text-gray-400 text-sm">{message}</p>
                </div>
            </div>
            <div className="flex gap-3 justify-end">
                <button
                    onClick={onCancel}
                    className="btn-secondary text-sm py-1.5 px-4"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="btn-danger text-sm py-1.5 px-4"
                >
                    Yes, Delete
                </button>
            </div>
        </div>
    </div>
);

export default ConfirmDialog;
