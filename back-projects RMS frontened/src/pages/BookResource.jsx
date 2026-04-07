import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { CheckCircle, XCircle, Pin, Search, Clock } from 'lucide-react';

const BookResource = () => {
    const [resources, setResources] = useState([]);
    const [form, setForm] = useState({ resource: '', startDateTime: '', endDateTime: '' });
    const [availability, setAvailability] = useState(null);
    const [checking, setChecking] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        api.get('/resources').then(r => setResources(r.data)).catch(() => toast.error('Failed to load resources'));
    }, []);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setAvailability(null);
    };

    const checkAvailability = async () => {
        if (!form.resource || !form.startDateTime || !form.endDateTime) {
            return toast.error('Fill in all fields before checking');
        }
        if (new Date(form.endDateTime) <= new Date(form.startDateTime)) {
            return toast.error('End time must be after start time');
        }
        setChecking(true);
        try {
            const { data } = await api.get('/bookings/availability', {
                params: { resourceId: form.resource, startDateTime: form.startDateTime, endDateTime: form.endDateTime }
            });
            setAvailability(data.available);
            if (data.available) toast.success('Resource is available!');
            else toast.error('Resource is NOT available for this time slot');
        } catch {
            toast.error('Availability check failed');
        } finally {
            setChecking(false);
        }
    };

    const handleSubmit = async e => {
        e.preventDefault();
        if (availability === false) return toast.error('Resource is not available');
        if (new Date(form.endDateTime) <= new Date(form.startDateTime)) {
            return toast.error('End time must be after start time');
        }
        setSubmitting(true);
        try {
            await api.post('/bookings', {
                resource: form.resource,
                startDateTime: form.startDateTime,
                endDateTime: form.endDateTime
            });
            toast.success('Booking submitted! Awaiting approval.');
            setForm({ resource: '', startDateTime: '', endDateTime: '' });
            setAvailability(null);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Booking failed');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className="page-title">Book a Resource</h1>

            <div className="glass-card p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="form-label">Select Resource</label>
                        <select name="resource" value={form.resource} onChange={handleChange} className="form-input" required>
                            <option value="">Choose a resource…</option>
                            {resources.map(r => (
                                <option key={r._id} value={r._id}>
                                    {r.resourceName} ({r.resourceType?.typeName} — {r.building?.buildingName})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="form-label">Start Date & Time</label>
                            <input
                                type="datetime-local"
                                name="startDateTime"
                                value={form.startDateTime}
                                onChange={handleChange}
                                className="form-input"
                                required
                            />
                        </div>
                        <div>
                            <label className="form-label">End Date & Time</label>
                            <input
                                type="datetime-local"
                                name="endDateTime"
                                value={form.endDateTime}
                                onChange={handleChange}
                                className="form-input"
                                required
                            />
                        </div>
                    </div>

                    {/* Availability indicator */}
                    {availability !== null && (
                        <div className={`p-3 rounded-lg text-sm font-medium border flex items-center gap-2 ${availability
                            ? 'bg-emerald-900/30 border-emerald-700 text-emerald-300'
                            : 'bg-red-900/30 border-red-700 text-red-300'}`}>
                            {availability ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <XCircle className="w-5 h-5 flex-shrink-0" />}
                            <span>{availability ? 'Resource is available for selected time' : 'Resource is NOT available — please choose different time'}</span>
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={checkAvailability}
                            disabled={checking}
                            className="btn-secondary flex-1"
                        >
                            {checking ? 'Checking…' : 'Check Availability'}
                        </button>
                        <button
                            type="submit"
                            disabled={submitting || availability === false}
                            className="btn-primary flex-1"
                        >
                            {submitting ? 'Submitting…' : 'Submit Booking'}
                        </button>
                    </div>
                </form>

                <div className="mt-6 p-3 bg-gray-800/40 rounded-lg text-xs text-gray-500 space-y-2">
                    <p className="flex items-center gap-2"><Pin className="w-4 h-4 text-indigo-400" /> Bookings require approver approval before becoming active.</p>
                    <p className="flex items-center gap-2"><Search className="w-4 h-4 text-indigo-400" /> Use "Check Availability" to verify there's no time conflict.</p>
                    <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-indigo-400" /> Status will be "pending" until an approver reviews it.</p>
                </div>
            </div>
        </div>
    );
};

export default BookResource;
