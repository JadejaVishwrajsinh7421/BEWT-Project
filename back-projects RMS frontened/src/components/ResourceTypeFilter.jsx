import React from 'react';
import { resourceTypes } from '../data/resourceTypes';

const ResourceTypeFilter = ({ selectedType, onTypeChange }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md transition-colors duration-300">
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                🏷️ Filter by Resource Type
            </label>
            <select
                value={selectedType}
                onChange={(e) => onTypeChange(e.target.value)}
                className="w-full border-2 border-gray-300 dark:border-gray-600 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 dark:text-white transition-colors duration-200"
            >
                <option value="">All Types</option>
                {resourceTypes.map((type) => (
                    <option key={type.id} value={type.name}>
                        {type.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default ResourceTypeFilter;
