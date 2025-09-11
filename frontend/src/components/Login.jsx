import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useLoginUserMutation } from '../redux/features/auth/authApi';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/features/auth/authSlice';

const Login = () => {
    const [message, setMessage] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();
    const [loginUser, { isLoading: loginLoading }] = useLoginUserMutation()
    const navigate = useNavigate()
   
    // Login handler
    const handleLogin = async (e) => {
        e.preventDefault();
        const data = { email, password };

        try {
            const response = await loginUser(data).unwrap();
            console.log(response)
            const {token, user}=response
            dispatch(setUser({user}))
            alert("Login successfully")
            navigate("/")

        } catch (error) {
            console.error("Login Failed:", error);
            const errMsg = error?.data?.message || "Please provide a valid email and password";
            setMessage(errMsg);
        }
    };

    return (
        <section className="h-screen flex items-center justify-center bg-gray-100">
            <div className="max-w-md w-full border shadow bg-white p-10 rounded-lg">
                <h2 className="text-3xl font-semibold text-center mb-6">Please login</h2>

                <form onSubmit={handleLogin} className="space-y-6">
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
                        disabled={loginLoading}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-4 rounded-md text-lg"
                    >
                        {loginLoading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="mt-6 italic text-sm text-center">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-blue-600 underline">
                        Register
                    </Link>{' '}
                    here.
                </p>
            </div>
        </section>
    );
};

export default Login;
