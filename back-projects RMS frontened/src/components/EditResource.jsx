import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { buildings } from '../data/buildings';
import { resourceTypes } from '../data/resourceTypes';

const EditResource = ({ resources, updateResource }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        id: '',
        resource_name: '',
        resource_type: '',
        building_name: '',
        floor_number: '',
        department: '',
        capacity: '',
        description: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitted, setSubmitted] = useState(false);
    const departments = ['CSE', 'IT', 'EC', 'EE', 'ME', 'CE', 'ADMIN'];

    useEffect(() => {
        if (resources && resources.length > 0) {
            const resource = resources.find(r => r.id === parseInt(id));
            if (resource) {
                setFormData(resource);
                setLoading(false);
            } else {
                setLoading(false);
            }
        }
    }, [id, resources]);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.resource_name.trim()) newErrors.resource_name = 'Resource name is required';
        if (!formData.resource_type) newErrors.resource_type = 'Resource type is required';
        if (!formData.building_name) newErrors.building_name = 'Building is required';
        if (!formData.floor_number) newErrors.floor_number = 'Floor number is required';
        if (!formData.department) newErrors.department = 'Department is required';
        if (!formData.capacity || isNaN(formData.capacity)) newErrors.capacity = 'Valid capacity is required';
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            if (updateResource) {
                updateResource({
                    ...formData,
                    capacity: parseInt(formData.capacity),
                    floor_number: parseInt(formData.floor_number)
                });
                setSubmitted(true);
                setTimeout(() => navigate('/resources'), 1000);
            }
        } else {
            setErrors(newErrors);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent-gray dark:border-accent-gray"></div>
                    <p className="text-gray-600 dark:text-text-secondary-dark mt-4 font-medium">Loading resource...</p>
                </div>
            </div>
        );
    }

    if (!formData.id && !loading) {
        return (
            <div className="text-center py-12">
                <div className="text-4xl mb-4 text-accent-red">✕</div>
                <h2 className="text-3xl font-bold text-accent-red dark:text-accent-red mb-4">Resource Not Found</h2>
                <p className="text-gray-600 dark:text-text-secondary-dark mb-6">The resource you're trying to edit doesn't exist.</p>
                <button
                    onClick={() => navigate('/resources')}
                    className="bg-accent-gray hover:bg-[#6E6E70] dark:bg-accent-gray dark:hover:bg-[#6E6E70] text-white font-bold py-3 px-6 rounded-apple transition-colors duration-200 inline-flex items-center gap-2"
                >
                    Back to Resources
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            {submitted && (
                <div className="mb-6 p-4 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-400 dark:border-emerald-700 text-emerald-800 dark:text-accent-emerald rounded-apple flex items-center gap-3">
                    <span className="inline-block w-6 h-6 bg-accent-emerald rounded-full flex items-center justify-center text-white text-sm">✓</span>
                    <div>
                        <p className="font-bold">Resource Updated Successfully!</p>
                        <p className="text-sm">Redirecting to resources list...</p>
                    </div>
                </div>
            )}

            <div className="bg-white dark:bg-panel-dark-secondary p-8 shadow-apple-lg rounded-apple transition-colors duration-300">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-[#3A3A3C] rounded-apple flex items-center justify-center text-gray-700 dark:text-text-primary-dark font-bold text-lg">✎</div>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-text-primary-dark">Edit Resource</h2>
                        <p className="text-gray-600 dark:text-text-secondary-dark">ID: {id}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Resource Name */}
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                            � Resource Name
                        </label>
                        <input
                            type="text"
                            name="resource_name"
                            value={formData.resource_name}
                            onChange={handleChange}
                            className={`w-full border-2 px-4 py-3 rounded-apple focus:outline-none transition-colors duration-200 bg-gray-50 dark:bg-[#2A2A2E] dark:text-text-primary-dark ${errors.resource_name
                                    ? 'border-red-500 focus:ring-2 focus:ring-red-500'
                                    : 'border-gray-300 dark:border-border-dark focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500'
                                }`}
                        />
                        {errors.resource_name && (
                            <p className="text-red-500 dark:text-red-400 text-sm mt-1">! {errors.resource_name}</p>
                        )}
                    </div>

                    {/* Resource Type and Building */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                                Resource Type
                            </label>
                            <select
                                name="resource_type"
                                value={formData.resource_type}
                                onChange={handleChange}
                                className={`w-full border-2 px-4 py-3 rounded-apple focus:outline-none transition-colors duration-200 bg-gray-50 dark:bg-[#2A2A2E] dark:text-text-primary-dark ${errors.resource_type
                                        ? 'border-red-500 focus:ring-2 focus:ring-red-500'
                                        : 'border-gray-300 dark:border-border-dark focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500'
                                    }`}
                            >
                                <option value="">Select Type</option>
                                {resourceTypes.map((type) => (
                                    <option key={type.id} value={type.name}>
                                        {type.name}
                                    </option>
                                ))}
                            </select>
                            {errors.resource_type && (
                                <p className="text-red-500 dark:text-red-400 text-sm mt-1">! {errors.resource_type}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                                Building
                            </label>
                            <select
                                name="building_name"
                                value={formData.building_name}
                                onChange={handleChange}
                                className={`w-full border-2 px-4 py-3 rounded-apple focus:outline-none transition-colors duration-200 bg-gray-50 dark:bg-[#2A2A2E] dark:text-text-primary-dark ${errors.building_name
                                        ? 'border-red-500 focus:ring-2 focus:ring-red-500'
                                        : 'border-gray-300 dark:border-border-dark focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500'
                                    }`}
                            >
                                <option value="">Select Building</option>
                                {buildings.map((building) => (
                                    <option key={building.id} value={building.name}>
                                        {building.name}
                                    </option>
                                ))}
                            </select>
                            {errors.building_name && (
                                <p className="text-red-500 dark:text-red-400 text-sm mt-1">! {errors.building_name}</p>
                            )}
                        </div>
                    </div>

                    {/* Floor, Department, Capacity */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                                Floor Number
                            </label>
                            <input
                                type="number"
                                name="floor_number"
                                value={formData.floor_number}
                                onChange={handleChange}
                                className={`w-full border-2 px-4 py-3 rounded-apple focus:outline-none transition-colors duration-200 bg-gray-50 dark:bg-[#2A2A2E] dark:text-text-primary-dark ${errors.floor_number
                                        ? 'border-red-500 focus:ring-2 focus:ring-red-500'
                                        : 'border-gray-300 dark:border-border-dark focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500'
                                    }`}
                            />
                            {errors.floor_number && (
                                <p className="text-red-500 dark:text-red-400 text-sm mt-1">! {errors.floor_number}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                                Department
                            </label>
                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                className={`w-full border-2 px-4 py-3 rounded-apple focus:outline-none transition-colors duration-200 bg-gray-50 dark:bg-[#2A2A2E] dark:text-text-primary-dark ${errors.department
                                        ? 'border-red-500 focus:ring-2 focus:ring-red-500'
                                        : 'border-gray-300 dark:border-border-dark focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500'
                                    }`}
                            >
                                <option value="">Select Department</option>
                                {departments.map((dept) => (
                                    <option key={dept} value={dept}>
                                        {dept}
                                    </option>
                                ))}
                            </select>
                            {errors.department && (
                                <p className="text-red-500 dark:text-red-400 text-sm mt-1">! {errors.department}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                                Capacity
                            </label>
                            <input
                                type="number"
                                name="capacity"
                                value={formData.capacity}
                                onChange={handleChange}
                                className={`w-full border-2 px-4 py-3 rounded-apple focus:outline-none transition-colors duration-200 bg-gray-50 dark:bg-[#2A2A2E] dark:text-text-primary-dark ${errors.capacity
                                        ? 'border-red-500 focus:ring-2 focus:ring-red-500'
                                        : 'border-gray-300 dark:border-border-dark focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500'
                                    }`}
                            />
                            {errors.capacity && (
                                <p className="text-red-500 dark:text-red-400 text-sm mt-1">! {errors.capacity}</p>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                            Description (Optional)
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="w-full border-2 border-gray-300 dark:border-border-dark px-4 py-3 rounded-apple focus:outline-none focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500 transition-colors duration-200 bg-gray-50 dark:bg-[#2A2A2E] dark:text-text-primary-dark"
                        ></textarea>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-accent-gray hover:bg-[#6E6E70] dark:bg-accent-gray dark:hover:bg-[#6E6E70] text-white font-bold py-3 px-4 rounded-apple transition-colors duration-200 flex items-center justify-center gap-2 text-lg"
                        >
                            Save Changes
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/resources')}
                            className="flex-1 bg-gray-400 hover:bg-gray-500 dark:bg-[#3A3A3C] dark:hover:bg-[#48484A] text-white font-bold py-3 px-4 rounded-apple transition-colors duration-200 flex items-center justify-center gap-2 text-lg"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditResource;
