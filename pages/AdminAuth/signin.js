import React, { useState } from 'react';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Login Successful! Redirecting to upload section.');
        // Logic to handle authentication can be added here
        // Redirect to the upload page (replace with actual route)
        window.location.href = '/upload/UploadMovie';
    };

    const goBack = () => {
        window.location.href = '/';
    };

    const redirectToSignup = () => {
        window.location.href = '/AdminAuth/signup'; 
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100 relative">
            {/* Back button */}
            <button
                onClick={goBack}
                className="absolute border border-blue-600 top-10 right-4 flex items-center bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-gray-900 font-medium py-2 px-4 rounded-lg"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-5 h-5 mr-2"
                >
                   <path strokeLinecap="round" strokeLinejoin="round" d="M9 19l-7-7 7-7m-7 7h20" />

                </svg>

                Home
            </button>

            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Admin Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="mb-6">
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Login
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        After login,{' '}
                        <a
                            href="/admin/upload"
                            className="text-blue-600 font-bold hover:underline"
                        >
                            upload movies here
                        </a>
                        .
                    </p>
                </div>

                {/* Signup button */}
                <div className="mt-4 text-center">
                    <button
                        onClick={redirectToSignup}
                        className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                        Signup
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
