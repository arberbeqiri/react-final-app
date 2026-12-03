import React from 'react'

function Button({ children, onClick, type = "button" }) {
    return (
        <button type={type} onClick={onClick}
            className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors duration-300">
            {children}
        </button>
    )
}

export default Button