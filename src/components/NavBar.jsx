import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavBar() {
    const links = [
        { label: 'Home', to: '/' },
        { label: 'Login', to: '/login' },
        { label: 'Register', to: '/register' },
        { label: 'Product', to: '/product' },
        { label: 'Cart', to: '/cart' }
        { label: 'NotFound', to: '/notfound' }
    ]
    return (
        <header className="bg-slate-800 text-white p-4">
            <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <Link to="/" className="text-white mr-4 text-slate-800">MY SHOP</Link>
                <ul className="flex flex-wrap gap-4 text-sm font-medium">
                    {
                        links.map((link) => (

                            <NavLink key={link.to} end >
                                <li>{link.label}</li>

                            </NavLink>

                        ))
                    }


                </ul>

            </nav>
        </header>
    )
}

export default NavBar