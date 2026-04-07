import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ResourceList = ({ resources, deleteResource }) => {
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const handleDeleteClick = (id) => {
        setDeleteConfirm(id);
    };

    const confirmDelete = (id) => {
        deleteResource(id);
        setDeleteConfirm(null);
    };

    const cancelDelete = () => {
        setDeleteConfirm(null);
    };

    const getDepartmentBadgeColor = (dept) => {
        const colors = {
            CSE: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
            IT: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
            EC: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
            EE: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
            ME: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
            CE: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
            ADMIN: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        };
        return colors[dept] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md rounded-lg overflow-hidden transition-colors duration-300">
                <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                        <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-gray-600 dark:text-gray-300 font-semibold">Resource Name</th>
                        <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-gray-600 dark:text-gray-300 font-semibold">Type</th>
                        <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-gray-600 dark:text-gray-300 font-semibold">Building</th>
                        <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-gray-600 dark:text-gray-300 font-semibold">Floor</th>
                        <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-gray-600 dark:text-gray-300 font-semibold">Dept</th>
                        <th className="py-3 px-4 border-b dark:border-gray-600 text-center text-gray-600 dark:text-gray-300 font-semibold">Capacity</th>
                        <th className="py-3 px-4 border-b dark:border-gray-600 text-center text-gray-600 dark:text-gray-300 font-semibold">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {resources && resources.length > 0 ? (
                        resources.map((resource) => (
                            <tr key={resource.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 border-b dark:border-gray-700">
                                <td className="py-3 px-4 text-gray-800 dark:text-gray-200 font-medium">{resource.resource_name}</td>
                                <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                                    <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                                        {resource.resource_type}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-gray-700 dark:text-gray-300 text-sm">{resource.building_name}</td>
                                <td className="py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">{resource.floor_number}</td>
                                <td className="py-3 px-4">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDepartmentBadgeColor(resource.department)}`}>
                                        {resource.department}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-center text-gray-700 dark:text-gray-300 font-bold">{resource.capacity}</td>
                                <td className="py-3 px-4 text-center">
                                    <div className="flex gap-2 justify-center flex-wrap">
                                        <Link
                                            to={`/edit-resource/${resource.id}`}
                                            className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors duration-200"
                                        >
                                            Edit
                                        </Link>
                                        {deleteConfirm === resource.id ? (
                                            <>
                                                <button
                                                    onClick={() => confirmDelete(resource.id)}
                                                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors duration-200"
                                                >
                                                    Confirm
                                                </button>
                                                <button
                                                    onClick={cancelDelete}
                                                    className="bg-gray-500 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors duration-200"
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        ) : (
                                            <button
                                                onClick={() => handleDeleteClick(resource.id)}
                                                className="bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors duration-200"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="py-8 text-center text-gray-500 dark:text-gray-400">
                                <div className="text-2xl font-light mb-2">No data</div>
                                <p className="font-medium">No resources found.</p>
                                <p className="text-sm">Try adjusting your filters or add a new resource!</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ResourceList;
