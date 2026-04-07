import React, { useState } from 'react';

const Maintenance = () => {
    const [activeTab, setActiveTab] = useState('schedules');
    const [selectedSchedule, setSelectedSchedule] = useState(null);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [selectedAlert, setSelectedAlert] = useState(null);
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [selectedRepair, setSelectedRepair] = useState(null);
    const [isRepairModalOpen, setIsRepairModalOpen] = useState(false);
    const [scheduleFormData, setScheduleFormData] = useState({});
    const [alertFormData, setAlertFormData] = useState({});
    const [repairFormData, setRepairFormData] = useState({});

    const [maintenanceSchedules, setMaintenanceSchedules] = useState([
        {
            id: 1,
            resource: 'Classroom 101-A',
            building: 'Academic Block A',
            type: 'Electrical Check',
            scheduledDate: '2026-01-15',
            status: 'Scheduled',
            assignedTo: 'Electrical Team'
        },
        {
            id: 2,
            resource: 'Computer Lab 2',
            building: 'Computer Center',
            type: 'Software Update',
            scheduledDate: '2026-01-10',
            status: 'In Progress',
            assignedTo: 'IT Team'
        },
        {
            id: 3,
            resource: 'Auditorium Main',
            building: 'Auditorium Complex',
            type: 'Sound System Check',
            scheduledDate: '2026-01-20',
            status: 'Pending',
            assignedTo: 'Audio Team'
        },
        {
            id: 4,
            resource: 'Classroom 202-B',
            building: 'Academic Block B',
            type: 'AC Maintenance',
            scheduledDate: '2026-01-08',
            status: 'Completed',
            assignedTo: 'HVAC Team'
        },
    ]);

    const [maintenanceAlerts, setMaintenanceAlerts] = useState([
        {
            id: 1,
            resource: 'Seminar Hall 1',
            issue: 'Air conditioning not working',
            severity: 'High',
            dateReported: '2026-01-05',
            status: 'Active'
        },
        {
            id: 2,
            resource: 'Computer Lab 3',
            issue: 'Projector lamp needs replacement',
            severity: 'Medium',
            dateReported: '2026-01-06',
            status: 'Active'
        },
        {
            id: 3,
            resource: 'Classroom 150',
            issue: 'Light fixtures flickering',
            severity: 'Low',
            dateReported: '2026-01-04',
            status: 'In Progress'
        },
    ]);

    const [repairStatus, setRepairStatus] = useState([
        {
            id: 1,
            resource: 'Faculty Cabin 5',
            issue: 'Door lock malfunction',
            startDate: '2026-01-02',
            expectedCompletion: '2026-01-10',
            progress: 65,
            technician: 'John Doe'
        },
        {
            id: 2,
            resource: 'Meeting Room 3',
            issue: 'Conference table repair',
            startDate: '2026-01-03',
            expectedCompletion: '2026-01-07',
            progress: 40,
            technician: 'Jane Smith'
        },
        {
            id: 3,
            resource: 'Workshop Area',
            issue: 'Equipment calibration',
            startDate: '2026-01-01',
            expectedCompletion: '2026-01-12',
            progress: 85,
            technician: 'Mike Johnson'
        },
    ]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed':
                return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
            case 'In Progress':
                return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
            case 'Scheduled':
                return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
            case 'Pending':
                return 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200';
            case 'Active':
                return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
            default:
                return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
        }
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'High':
                return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
            case 'Medium':
                return 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200';
            case 'Low':
                return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
            default:
                return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
        }
    };

    const openScheduleModal = (schedule) => {
        setSelectedSchedule(schedule);
        setScheduleFormData({ status: schedule.status, assignedTo: schedule.assignedTo });
        setIsScheduleModalOpen(true);
    };

    const closeScheduleModal = () => {
        setIsScheduleModalOpen(false);
        setSelectedSchedule(null);
        setScheduleFormData({});
    };

    const openAlertModal = (alert) => {
        setSelectedAlert(alert);
        setAlertFormData({});
        setIsAlertModalOpen(true);
    };

    const closeAlertModal = () => {
        setIsAlertModalOpen(false);
        setSelectedAlert(null);
        setAlertFormData({});
    };

    const openRepairModal = (repair) => {
        setSelectedRepair(repair);
        setRepairFormData({ progress: repair.progress, expectedCompletion: repair.expectedCompletion });
        setIsRepairModalOpen(true);
    };

    const closeRepairModal = () => {
        setIsRepairModalOpen(false);
        setSelectedRepair(null);
        setRepairFormData({});
    };

    const handleSaveSchedule = () => {
        const updated = maintenanceSchedules.map(s =>
            s.id === selectedSchedule.id
                ? { ...s, status: scheduleFormData.status, assignedTo: scheduleFormData.assignedTo }
                : s
        );
        setMaintenanceSchedules(updated);
        alert('Schedule updated successfully!');
        closeScheduleModal();
    };

    const handleSaveAlert = () => {
        alert('Alert resolved successfully!');
        closeAlertModal();
    };

    const handleSaveRepair = () => {
        const updated = repairStatus.map(r =>
            r.id === selectedRepair.id
                ? { ...r, progress: parseInt(repairFormData.progress), expectedCompletion: repairFormData.expectedCompletion }
                : r
        );
        setRepairStatus(updated);
        alert('Repair progress updated successfully!');
        closeRepairModal();
    };

    return (
        <div className="py-8 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Maintenance Management</h1>
                <p className="text-gray-600 dark:text-gray-400">Track schedules, alerts, and repair status</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-gray-200 dark:border-gray-700">
                {[
                    { id: 'schedules', label: 'Schedules' },
                    { id: 'alerts', label: 'Alerts' },
                    { id: 'repairs', label: 'Repair Status' }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-3 font-semibold border-b-2 transition-all duration-200 ${
                            activeTab === tab.id
                                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                                : 'border-transparent text-gray-700 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Schedules Tab */}
            {activeTab === 'schedules' && (
                <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-700 dark:to-blue-700 text-white">
                                <th className="px-6 py-3 text-left text-sm font-semibold">Resource</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold">Building</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold">Maintenance Type</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold">Scheduled Date</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold">Assigned To</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {maintenanceSchedules.map((schedule) => (
                                <tr key={schedule.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-medium">{schedule.resource}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{schedule.building}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{schedule.type}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{schedule.scheduledDate}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{schedule.assignedTo}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(schedule.status)}`}>
                                            {schedule.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <button
                                            onClick={() => openScheduleModal(schedule)}
                                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors duration-200"
                                        >
                                            Update
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Alerts Tab */}
            {activeTab === 'alerts' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {maintenanceAlerts.map((alert) => (
                        <div
                            key={alert.id}
                            className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{alert.resource}</h3>
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(alert.severity)}`}>
                                    {alert.severity}
                                </span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 mb-4">{alert.issue}</p>
                            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                <p>Reported: {alert.dateReported}</p>
                                <p>Status: <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(alert.status)}`}>{alert.status}</span></p>
                            </div>
                            <button
                                onClick={() => openAlertModal(alert)}
                                className="w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors duration-200"
                            >
                                Resolve Alert
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Repair Status Tab */}
            {activeTab === 'repairs' && (
                <div className="space-y-6">
                    {repairStatus.map((repair) => (
                        <div
                            key={repair.id}
                            className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{repair.resource}</h3>
                                    <p className="text-gray-600 dark:text-gray-400">{repair.issue}</p>
                                </div>
                                <button
                                    onClick={() => openRepairModal(repair)}
                                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors duration-200"
                                >
                                    Update Progress
                                </button>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Start Date</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{repair.startDate}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Expected Completion</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{repair.expectedCompletion}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Technician</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{repair.technician}</p>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-2">
                                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Progress</p>
                                    <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{repair.progress}%</p>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                    <div
                                        className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                                        style={{ width: `${repair.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Schedule Modal */}
            {isScheduleModalOpen && selectedSchedule && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full">
                        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-700 dark:to-blue-700 p-6">
                            <h2 className="text-2xl font-bold text-white">Update Schedule - {selectedSchedule.resource}</h2>
                        </div>
                        <div className="p-8 space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Status</label>
                                <select value={scheduleFormData.status || ''} onChange={(e) => setScheduleFormData({ ...scheduleFormData, status: e.target.value })} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>Scheduled</option>
                                    <option>In Progress</option>
                                    <option>Completed</option>
                                    <option>Pending</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Assigned To</label>
                                <input type="text" value={scheduleFormData.assignedTo || ''} onChange={(e) => setScheduleFormData({ ...scheduleFormData, assignedTo: e.target.value })} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Notes</label>
                                <textarea placeholder="Add any notes about this maintenance" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" rows="4"></textarea>
                            </div>
                        </div>
                        <div className="px-8 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600 flex gap-3">
                            <button onClick={handleSaveSchedule} className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">Save</button>
                            <button onClick={closeScheduleModal} className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-semibold rounded-lg transition-colors duration-200">Cancel</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Alert Modal */}
            {isAlertModalOpen && selectedAlert && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full">
                        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-700 dark:to-blue-700 p-6">
                            <h2 className="text-2xl font-bold text-white">Resolve Alert - {selectedAlert.resource}</h2>
                        </div>
                        <div className="p-8 space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Issue</label>
                                <p className="text-gray-900 dark:text-white">{selectedAlert.issue}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Action Taken</label>
                                <textarea placeholder="Describe the action taken to resolve this alert" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" rows="4"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Resolved By</label>
                                <input type="text" placeholder="Your name" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        </div>
                        <div className="px-8 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600 flex gap-3">
                            <button onClick={handleSaveAlert} className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">Resolve</button>
                            <button onClick={closeAlertModal} className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-semibold rounded-lg transition-colors duration-200">Cancel</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Repair Modal */}
            {isRepairModalOpen && selectedRepair && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full">
                        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-700 dark:to-blue-700 p-6">
                            <h2 className="text-2xl font-bold text-white">Update Repair Progress - {selectedRepair.resource}</h2>
                        </div>
                        <div className="p-8 space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Current Progress (%)</label>
                                <input type="number" min="0" max="100" value={repairFormData.progress || 0} onChange={(e) => setRepairFormData({ ...repairFormData, progress: e.target.value })} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Estimated Completion Date</label>
                                <input type="date" value={repairFormData.expectedCompletion || ''} onChange={(e) => setRepairFormData({ ...repairFormData, expectedCompletion: e.target.value })} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Progress Notes</label>
                                <textarea placeholder="Add notes about repair progress" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" rows="4"></textarea>
                            </div>
                        </div>
                        <div className="px-8 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600 flex gap-3">
                            <button onClick={handleSaveRepair} className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">Save</button>
                            <button onClick={closeRepairModal} className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-semibold rounded-lg transition-colors duration-200">Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Maintenance;
