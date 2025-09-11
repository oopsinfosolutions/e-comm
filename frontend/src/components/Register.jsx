


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../redux/features/auth/authApi';

const Register = () => {
    const [message, setMessage] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [registerUser, { isLoading }] = useRegisterUserMutation();
    const navigate = useNavigate(); 

    const handleRegister = async (e) => {
        e.preventDefault();
        const data = { username, email, password }; 

        try {
            await registerUser(data).unwrap();
            alert("Registration successful");
            navigate('/login');
        } catch (error) {
            console.error("Registration failed:", error);
            const errMsg = error?.data?.message || "Registration failed";
            setMessage(errMsg);
        }
    };

    return (
        <section className="h-screen flex items-center justify-center bg-gray-100">
            <div className="max-w-md w-full border shadow bg-white p-10 rounded-lg">
                <h2 className="text-3xl font-semibold text-center mb-6">Please Register</h2>

                <form onSubmit={handleRegister} className="space-y-6">
                    <input
                        type="text"
                        name="username"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Username"
                        required
                        className="w-full bg-gray-100 focus:outline-none px-5 py-4 rounded text-base"
                    />

                    <input
                        type="email"
                        name="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        required
                        className="w-full bg-gray-100 focus:outline-none px-5 py-4 rounded text-base"
                    />

                    <input
                        type="password"
                        name="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                        className="w-full bg-gray-100 focus:outline-none px-5 py-4 rounded text-base"
                    />

                    {message && <p className="text-red-500">{message}</p>}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-4 rounded-md text-lg"
                    >
                        {isLoading ? "Registering..." : "Register"}
                    </button>
                </form>

                <p className="mt-6 italic text-sm text-center">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-600 underline">
                        Login
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default Register;
