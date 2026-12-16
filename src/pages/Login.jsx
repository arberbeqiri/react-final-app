import React from 'react'
import Input from '../components/Input'
import Button from '../components/Button'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'




function Login({ onLogin, currentUser }) {
    const navigate = useNavigate()
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')

    useEffect(() => {
        if (currentUser) {
            navigate('/product')
        }
    }, [currentUser, navigate])


    const handleSubmit = (e) => {
        e.preventDefault();
        const normailzedEmail = email.toLowerCase();
        fetch(`http://localhost:5000/users?email=${normailzedEmail}`)
            .then((response) => {
                return response.json()
            })
            .then((users) => {
                const user = users.find((user) => user.password === password)
                if (!user) {
                    alert('Wrong email or password')
                    return
                }
                const loggedInUser = {
                    id: user.id,
                    email: normailzedEmail,
                    password: password,
                }
                onLogin(loggedInUser)
                navigate('/')


            })
    }
    return (<>
        <main className="mx-auto flex flex-1 w-full flex-col items-center justify-center px-4 py-16 ">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 border-slate-300 border p-6 rounded bg-white">
                <h1 className="text-2xl font-bold">Welcome Back!</h1>
                <p>Log in to access your account.</p>
                <div className="flex flex-col gap-4 mt-6">
                    <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        label="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        label="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                </div>
                <Button type="submit">Login</Button>
            </form>

        </main>
    </>
    )
}

export default Login