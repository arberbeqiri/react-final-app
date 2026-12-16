import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavBar({ currentUser, handleLogout }) {
    const links = [
        { label: 'Home', to: '/' },
        { label: 'Product', to: '/product' },
        { label: 'Cart', to: '/cart' }

    ]
    return (
        <header className="bg-slate-800 text-white p-4">
            <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <Link to="/" className="text-white mr-4">MY SHOP</Link>
                <ul className="flex flex-wrap gap-4 text-sm font-medium">
                    {
                        links.map((link) => (

                            <li key={link.to}>
                                <NavLink to={link.to} end>{link.label}</NavLink>
                            </li>

                        ))

                    }
                    {
                        currentUser ? (
                            <>
                                <li> {currentUser.email}</li>
                                <li >
                                    <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded">
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li className="flex gap-4">
                                <NavLink to="/login" className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded">
                                    Login
                                </NavLink>
                                <NavLink to="/register" className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded">
                                    Register
                                </NavLink>
                            </li>
                        )
                    }

                </ul>

            </nav>
        </header>
    )
}

export default NavBar