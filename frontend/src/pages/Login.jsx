import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { MdHandyman } from 'react-icons/md';
import { FiEye, FiEyeOff } from 'react-icons/fi';

export default function Login() {
  const [form, setForm] = useState({ mobile: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.mobile || !form.password) return toast.efrror('Please fill all fields');
    setLoading(true);
    try {
      const user = await login(form.mobile, form.password);
      toast.success(`Welcome back, ${user.name}! 👋`);
      navigate(user.role === 'provider' ? '/provider/dashboard' : '/customer/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="rounded-xl p-2.5" style={{ backgroundColor: '#0f2544' }}>
              <MdHandyman className="text-orange-400 text-2xl" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Worko</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-500 mt-1 text-sm">Login to your account</p>
        </div>

        <div className="card shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-sm">+91</span>
                <input
                  type="tel"
                  placeholder="9876543210"
                  className="input-field pl-14"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  maxLength={10}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="input-field pr-12"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full text-center disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? 'Logging in...' : 'Login →'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-orange-500 font-semibold hover:underline">Sign up free</Link>
            </p>
          </div>

          {/* Demo accounts */}
          <div className="mt-4 p-4 bg-blue-50 rounded-xl">
            <p className="text-xs text-blue-700 font-semibold mb-2">🧪 Demo Accounts (after seeding):</p>
            <p className="text-xs text-blue-600">Customer: 9999999901 / pass123</p>
            <p className="text-xs text-blue-600">Provider: 9999999902 / pass123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
