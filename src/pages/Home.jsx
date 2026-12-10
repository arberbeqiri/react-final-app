import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <>
            <main className="mx-auto flex flex-1 w-full flex-col justify-center px-4 py-16 ">
                <p className="text-sm font-medium text-blue-500">Welcome to the Home Page!</p>
                <h1 className="text-4xl font-bold text-slate-800">This is my shop</h1>

                <Link to="/product" className="mt-8 inline-flex w-fit bg-red-500 text-white px-4 py-2 rounded">Go to Products</Link>

            </main>
        </>
    )
}

export default Home