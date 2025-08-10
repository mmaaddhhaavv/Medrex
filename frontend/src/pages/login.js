import React, { useState, useEffect } from 'react';
import { Hospital, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('doctor');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Map frontend role to backend username
    const roleToUsername = {
        doctor: 'doctor',
        nursing: 'nurse',
        reception: 'reception',
        lab_technician: 'labtech',
        admin: 'admin',
        patient: 'patient',
    };

    // Map backend role to route
    const roleToRoute = {
        doctor: '/doctor',
        nurse: '/nurse',
        admin: '/administration',
        reception: '/reception',
        labtech: '/labtech',
        patient: '/patient',
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        const username = roleToUsername[role];
        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const data = await response.json();
            if (response.ok && data.success) {
                // Redirect to the correct portal
                const route = roleToRoute[data.role];
                if (route) {
                    navigate(route);
                } else {
                    setError('Unknown user role.');
                }
            } else {
                setError(data.message || 'Login failed.');
            }
        } catch (err) {
            setError('Network error.');
        }
    };

    // Auto-fill email when role changes for demo purposes
    useEffect(() => {
        if(role) {
            setEmail(`${role.split('_')[0]}@medrex.com`);
        } else {
            setEmail('');
        }
    }, [role]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 font-sans">
            <div className="w-full max-w-md m-4">
                <div className="text-center mb-8">
                    <div className="flex justify-center items-center mb-4">
                       <Hospital className="text-blue-600" size={48} />
                       <span className="text-4xl font-bold text-gray-800 ml-3">MedRex</span>
                    </div>
                    <p className="text-gray-600">Unified Hospital Management System</p>
                </div>

                <div className="bg-white rounded-xl shadow-2xl p-8">
                    <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Portal Login</h2>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label htmlFor="role" className="text-sm font-bold text-gray-600 block mb-2">Select Your Role</label>
                            <select 
                                id="role" 
                                value={role} 
                                onChange={(e) => setRole(e.target.value)} 
                                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 transition"
                            >
                                <option value="doctor">Doctor</option>
                                <option value="nursing">Nursing Staff</option>
                                <option value="reception">Reception/Billing</option>
                                <option value="lab_technician">Lab Technician</option>
                                <option value="admin">Administrator</option>
                                <option value="patient">Patient</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="email" className="text-sm font-bold text-gray-600 block mb-2">Username / Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="e.g., doctor@medrex.com"
                                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 transition" 
                                required 
                            />
                        </div>

                         <div>
                            <label htmlFor="password"className="text-sm font-bold text-gray-600 block mb-2">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 transition" 
                                required 
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                        
                        <div>
                            <button 
                                type="submit" 
                                className="w-full flex justify-center items-center py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md transition-all duration-300 ease-in-out transform hover:scale-105"
                            >
                                <LogIn className="mr-2" size={20} />
                                Login
                            </button>
                        </div>
                         <div className="text-center">
                             <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
                        </div>
                    </form>
                </div>
                 <p className="text-center text-gray-500 text-sm mt-6">
                    &copy; 2025 MedRex Corporation. All rights reserved.
                </p>
            </div>
        </div>
    );
}