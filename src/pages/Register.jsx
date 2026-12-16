import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'


function Register({ currentUser }) {
    const navigate = useNavigate()

    useEffect(() => {
        if (currentUser) {
            navigate('/product')
        }
    }, [currentUser, navigate])

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [password, setPassword] = useState('')

    const createUser = (e) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            alert('Passwords do not match')
            return
        }
        fetch(`http://localhost:5000/users?email=${email}`)
            .then((response) => {
                return response.json()
            })
            .then((users) => {
                if (users.length > 0) {
                    throw new Error('User already exists')
                }
                const newUser = {
                    name: name,
                    email: email,
                    password: password,
                }
                return fetch('http://localhost:5000/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newUser)
                }).then(response => {
                    return response.json()
                }).then(() => {
                    navigate('/login')
                })



            })
            .catch((error) => {
                console.error('Error:', error)
                alert(error.message)
            })
    }


    return (
        <>
            <main className="flex flex-1 items-center justify-center px-4">
                <form onSubmit={createUser} className="flex flex-col gap-4 border-slate-300 border p-6 rounded bg-white">
                    <h1 className="text-2xl font-bold">Register</h1>
                    <p>Please fill in your details to register.</p>
                    <div className="flex flex-col gap-4 mt-6">
                        <Input
                            id="name"
                            type="text"
                            placeholder="Enter your name"
                            label="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)} />

                        <Input
                            id="email"
                            type="email"
                            label="Email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} />

                        <Input
                            id="password"
                            type="password"
                            label="Password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} />

                        <Input
                            id="confirmPassword"
                            type="password"
                            label="Confirm Password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)} />
                        <Button type="submit">Register</Button>







                    </div>
                </form>



            </main>
        </>
    )
}

export default Register