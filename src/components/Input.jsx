import React from 'react'

function Input({ id, type, label, placeholder, value, onChange }) {
    return (
        <div className="flex flex-col gap-2">
            {
                label ? (
                    <label htmlFor={id} className="text-sm font-semibold text-gray-700">{label}</label>
                ) : null
            }
            <input
                id={id}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />


        </div>
    )
}

export default Input