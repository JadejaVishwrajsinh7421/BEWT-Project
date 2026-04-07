import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildings } from '../data/buildings';
import { resourceTypes } from '../data/resourceTypes';

const AddResource = ({ addResource }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    resource_name: '',
    resource_type: '',
    building_name: '',
    floor_number: '',
    department: '',
    capacity: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const departments = ['CSE', 'IT', 'EC', 'EE', 'ME', 'CE', 'ADMIN'];

  const validateForm = () => {
    const e = {};
    if (!formData.resource_name) e.resource_name = true;
    if (!formData.resource_type) e.resource_type = true;
    if (!formData.building_name) e.building_name = true;
    if (!formData.floor_number) e.floor_number = true;
    if (!formData.department) e.department = true;
    if (!formData.capacity) e.capacity = true;
    return e;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateForm();
    if (Object.keys(err).length === 0) {
      addResource?.({
        ...formData,
        floor_number: Number(formData.floor_number),
        capacity: Number(formData.capacity)
      });
      setSubmitted(true);
      setTimeout(() => navigate('/resources'), 1200);
    } else {
      setErrors(err);
    }
  };

  const inputBase =
    "w-full rounded-lg px-4 py-2.5 text-sm transition outline-none";

  const inputDark =
    "bg-[#1F1F24] border border-[#2A2A32] text-gray-100 placeholder-gray-500 " +
    "focus:border-gray-500 focus:ring-1 focus:ring-gray-600";

  const inputError =
    "border-red-500 focus:ring-red-500";

  return (
    <div className="min-h-screen bg-[#0F0F12] flex items-center justify-center px-4">

      <div className="w-full max-w-4xl bg-[#16161A] border border-[#2A2A32]
                      rounded-2xl shadow-xl">

        {/* Header */}
        <div className="px-10 py-6 border-b border-[#2A2A32]">
          <h1 className="text-xl font-semibold text-gray-100">
            Add Resource
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            University infrastructure resource registration
          </p>
        </div>

        {submitted && (
          <div className="mx-10 mt-6 p-4 rounded-lg
                          bg-emerald-900/20 border border-emerald-700
                          text-emerald-400 text-sm">
            ✔ Resource successfully added. Redirecting…
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-10 py-8 space-y-8">

          {/* Resource Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Resource Name
            </label>
            <input
              name="resource_name"
              value={formData.resource_name}
              onChange={handleChange}
              className={`${inputBase} ${inputDark} ${errors.resource_name && inputError}`}
              placeholder="Classroom A-101 / CSE Lab"
            />
          </div>

          {/* Type & Building */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">
                Resource Type
              </label>
              <select
                name="resource_type"
                value={formData.resource_type}
                onChange={handleChange}
                className={`${inputBase} ${inputDark} ${errors.resource_type && inputError}`}
              >
                <option value="">Select type</option>
                {resourceTypes.map(r => (
                  <option key={r.id} value={r.name}>{r.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">
                Building
              </label>
              <select
                name="building_name"
                value={formData.building_name}
                onChange={handleChange}
                className={`${inputBase} ${inputDark} ${errors.building_name && inputError}`}
              >
                <option value="">Select building</option>
                {buildings.map(b => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Floor / Dept / Capacity */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ['floor_number', 'Floor'],
              ['department', 'Department'],
              ['capacity', 'Capacity']
            ].map(([key, label]) => (
              <div key={key}>
                <label className="block mb-2 text-sm font-medium text-gray-300">
                  {label}
                </label>
                {key === 'department' ? (
                  <select
                    name={key}
                    value={formData[key]}
                    onChange={handleChange}
                    className={`${inputBase} ${inputDark} ${errors[key] && inputError}`}
                  >
                    <option value="">Select</option>
                    {departments.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    name={key}
                    value={formData[key]}
                    onChange={handleChange}
                    className={`${inputBase} ${inputDark} ${errors[key] && inputError}`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Description
            </label>
            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={`${inputBase} ${inputDark}`}
              placeholder="Optional notes"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t border-[#2A2A32]">
            <button
              type="button"
              onClick={() => navigate('/resources')}
              className="px-6 py-2.5 rounded-lg text-sm
                         bg-[#1F1F24] border border-[#2A2A32]
                         text-gray-300 hover:bg-[#2A2A32] transition">
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg text-sm font-medium
                         bg-gray-700 hover:bg-gray-600
                         text-white transition">
              Save Resource
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddResource;
